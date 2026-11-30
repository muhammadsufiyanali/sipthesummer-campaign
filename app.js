/* #SipTheSummer: content calendar & post preview */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const ICONS = { ig: 'fa-brands fa-instagram', tt: 'fa-brands fa-tiktok', fb: 'fa-brands fa-facebook' };
const NAMES = { ig: 'Instagram', tt: 'TikTok', fb: 'Facebook' };

/* day (1-28), platform, title, emoji, headline, background, caption, type */
const POSTS = [
    [1, 'ig', 'Mystery flavour #1', '❓', 'Guess the<br>flavour!', 'linear-gradient(135deg,#1B1036,#5B2A86)', 'Something juicy is coming... 👀 Drop your guess below! #SipTheSummer', 'Story + Post'],
    [3, 'tt', 'Countdown Reel', '⏳', '7 days<br>to go', '#FFD23F', 'The countdown is ON. Summer menu drops next week 🍹', 'Reel'],
    [5, 'fb', 'Teaser event', '📍', 'Save<br>the date', '#2EC4B6', 'Join us for the summer menu launch at Zest Clifton. Free tastings! 🎉', 'Event'],
    [8, 'ig', 'Menu reveal', '🥭', 'Mango<br>Tango', '#FFB000', 'Meet Mango Tango: Sindhri mango, a hint of lime and pure sunshine ☀️ #SipTheSummer', 'Carousel'],
    [9, 'tt', 'Making-of Reel', '🍓', 'Berry<br>Blast', '#FF2E6A', 'From fresh strawberries to your cup in 30 seconds 🍓 #SipTheSummer', 'Reel'],
    [11, 'ig', 'Influencer visit', '📸', 'Taste<br>test!', 'linear-gradient(135deg,#FF4D8D,#FF8A00)', 'Our favourite foodies tried the full summer menu. Which one would YOU pick?', 'Reel'],
    [12, 'fb', 'Menu album', '🍹', 'Summer<br>Menu', '#FF8A00', 'The full summer menu is here! 6 new drinks, all made fresh daily.', 'Album'],
    [15, 'ig', 'Contest launch', '🤳', '#Sip<br>Selfie', '#2EC4B6', 'CONTEST 🎁 Post a selfie with your Zest drink, tag us and #SipSelfie to win free drinks for a month!', 'Post + Story'],
    [17, 'tt', 'Trend challenge', '💃', 'Sip &<br>Dance', '#7C5CFF', 'Show us your best summer sip dance. Use our sound! 🎵', 'Reel'],
    [19, 'ig', 'Poll story', '🗳️', 'Mango or<br>Berry?', '#FFD23F', 'Team Mango 🥭 or Team Berry 🍓? Vote in our story!', 'Story'],
    [20, 'fb', 'Contest reminder', '⏰', '3 days<br>left!', '#FF4D8D', 'Only 3 days left to enter the #SipSelfie contest. Don’t miss out!', 'Post'],
    [22, 'ig', 'BOGO offer', '🎉', 'Buy 1<br>Get 1', 'linear-gradient(135deg,#FFD23F,#FF8A00)', 'BUY 1 GET 1 FREE on all summer drinks this week only! Bring a friend 💛', 'Post + Ad'],
    [24, 'tt', 'Winners Reel', '🏆', 'Meet the<br>winners', '#1B1036', 'Congrats to our #SipSelfie winners! Thank you Karachi 💛', 'Reel'],
    [26, 'fb', 'WhatsApp order', '💬', 'Order on<br>WhatsApp', '#25D366', 'Now taking orders on WhatsApp! Tap to chat and get it delivered.', 'Ad'],
    [28, 'ig', 'Thank-you post', '💛', 'Thank you,<br>Karachi', '#FF4D8D', 'What a summer! Thank you for sipping with us. See you next season ✨', 'Post']
];

let filter = 'all', selected = 3;
const start = new Date(); start.setDate(start.getDate() - ((start.getDay() + 6) % 7)); // this Monday

function renderCalendar() {
    const names = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => `<div class="day-name">${d}</div>`).join('');
    let days = '';
    for (let d = 1; d <= 28; d++) {
        const date = new Date(start); date.setDate(start.getDate() + d - 1);
        const posts = POSTS.map((p, i) => [p, i]).filter(([p]) => p[0] === d);
        days += `<div class="day"><small>${date.toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}</small>${posts.map(([p, i]) =>
            `<button class="post p-${p[1]}${i === selected ? ' sel' : ''}${filter !== 'all' && filter !== p[1] ? ' dim' : ''}" data-i="${i}"><i class="${ICONS[p[1]]}"></i>${p[2]}</button>`).join('')}</div>`;
    }
    $('#calendar').innerHTML = names + days;
}

function preview(i) {
    const p = POSTS[i];
    const date = new Date(start); date.setDate(start.getDate() + p[0] - 1);
    const dark = /1B1036|7C5CFF|5B2A86/.test(p[5]);
    $('#pv-art').style.background = p[5];
    $('#pv-art').style.color = dark ? '#fff' : '#1B1036';
    $('#pv-art').innerHTML = `<span class="badge">${NAMES[p[1]]} · ${p[7]}</span><div><div class="big">${p[3]}</div><h4>${p[4]}</h4></div>`;
    $('#pv-cap').textContent = p[6];
    $('#pv-meta').textContent = 'Scheduled for ' + date.toLocaleDateString('en-US', { weekday: 'long', day: 'numeric', month: 'long' }) + ' · 6:00 PM';
    $('#pv-likes').textContent = (800 + (i * 137) % 1400).toLocaleString() + ' likes (preview)';
    $('#like').className = 'fa-regular fa-heart';
}

$('#calendar').addEventListener('click', e => {
    const b = e.target.closest('.post'); if (!b) return;
    selected = +b.dataset.i; renderCalendar(); preview(selected);
});
$('#filters').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    filter = b.dataset.f; $$('#filters button').forEach(x => x.classList.toggle('on', x === b));
    if (filter !== 'all' && POSTS[selected][1] !== filter) { selected = POSTS.findIndex(p => p[1] === filter); preview(selected); }
    renderCalendar();
});
$('#like').addEventListener('click', e => { e.target.classList.toggle('fa-regular'); e.target.classList.toggle('fa-solid'); });

renderCalendar(); preview(selected);
