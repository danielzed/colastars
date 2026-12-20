(function () {
  const wrap = (viewBox, body, className = '') =>
    `<svg class="art ${className}" viewBox="${viewBox}" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;

  const star = (x, y, s = 1, fill = '#ffc83d') =>
    `<path d="M${x} ${y - 11 * s}l${3.4 * s} ${6.9 * s} ${7.6 * s} ${1.1 * s}-${5.5 * s} ${5.4 * s} ${1.3 * s} ${7.6 * s}-${6.8 * s}-${3.6 * s}-${6.8 * s} ${3.6 * s} ${1.3 * s}-${7.6 * s}-${5.5 * s}-${5.4 * s} ${7.6 * s}-${1.1 * s}z" fill="${fill}" stroke="#273469" stroke-width="2.6" stroke-linejoin="round"/>`;

  window.ART = {
    sleep: wrap('0 0 120 120', `
      <circle cx="60" cy="60" r="53" fill="#e9e6ff"/>
      <path d="M88 25c-8 5-12 17-6 26 6 8 17 9 25 4-7 15-25 22-40 14-14-8-18-26-10-40 7-13 19-17 31-4Z" fill="#ffd568" stroke="#273469" stroke-width="4" stroke-linejoin="round"/>
      ${star(26, 28, .6, '#fff')} ${star(91, 72, .45)}
      <path d="M18 92V61c0-5 4-9 9-9h68c5 0 9 4 9 9v31" fill="#fff" stroke="#273469" stroke-width="4" stroke-linecap="round"/>
      <path d="M18 80h86v18H18z" fill="#8bd5ff" stroke="#273469" stroke-width="4"/>
      <rect x="29" y="68" width="31" height="18" rx="9" fill="#ffd6e5" stroke="#273469" stroke-width="4"/>
      <path d="M62 74h38v11H62z" fill="#b6a7ff" stroke="#273469" stroke-width="4"/>
      <path d="M20 102h84M30 110v-8M94 110v-8" stroke="#273469" stroke-width="4" stroke-linecap="round"/>
    `),

    rope: wrap('0 0 120 120', `
      <circle cx="60" cy="60" r="53" fill="#fff0dc"/>
      <path d="M22 38c15-21 54-25 76-5M27 49c15-18 47-20 66-4" fill="none" stroke="#273469" stroke-width="5" stroke-linecap="round"/>
      <path d="M20 35l13 14M99 36 86 51" stroke="#ff6f91" stroke-width="8" stroke-linecap="round"/>
      <path d="M20 35l13 14M99 36 86 51" stroke="#273469" stroke-width="3" stroke-linecap="round"/>
      <path d="M28 85c4-9 13-12 21-7l5 3c7-6 18-5 23 3l12 20H18l10-19Z" fill="#8bd5ff" stroke="#273469" stroke-width="4" stroke-linejoin="round"/>
      <path d="M25 95h69l4 9H20z" fill="#fff" stroke="#273469" stroke-width="4" stroke-linejoin="round"/>
      <path d="M51 82l7 10M68 81l-4 11" stroke="#273469" stroke-width="3.5" stroke-linecap="round"/>
      ${star(27, 26, .42)} ${star(93, 67, .42, '#ff8ca7')}
    `),

    teeth: wrap('0 0 120 120', `
      <circle cx="60" cy="60" r="53" fill="#e8faff"/>
      <path d="M48 23c11-7 22-3 28 4 10-5 22 2 22 15 0 16-7 27-11 42-3 11-12 14-17 2l-2-10-2 10c-5 12-14 9-17-2-4-15-11-26-11-42 0-9 4-15 10-19Z" fill="#fff" stroke="#273469" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="48" cy="47" r="3" fill="#273469"/><circle cx="75" cy="47" r="3" fill="#273469"/>
      <path d="M53 58c5 5 12 5 17 0" fill="none" stroke="#ff7898" stroke-width="4" stroke-linecap="round"/>
      <path d="m83 88 19-44" stroke="#7669e8" stroke-width="7" stroke-linecap="round"/>
      <path d="m30 57 51-9 2 11-51 9z" fill="#9fe4ff" stroke="#273469" stroke-width="3.5"/>
      <path d="m82 90 8 17 11-2-8-17Z" fill="#ff9cb4" stroke="#273469" stroke-width="3.5" stroke-linejoin="round"/>
      ${star(25, 29, .45)}
    `),

    tidy: wrap('0 0 120 120', `
      <circle cx="60" cy="60" r="53" fill="#fff3d9"/>
      <rect x="22" y="49" width="27" height="27" rx="4" transform="rotate(-8 35 62)" fill="#ff8ca7" stroke="#273469" stroke-width="4"/>
      <rect x="49" y="38" width="28" height="29" rx="4" transform="rotate(8 63 52)" fill="#8bd5ff" stroke="#273469" stroke-width="4"/>
      <rect x="69" y="54" width="25" height="25" rx="4" transform="rotate(-5 81 67)" fill="#ffd568" stroke="#273469" stroke-width="4"/>
      <path d="M18 75h84l-7 28H25z" fill="#a99df8" stroke="#273469" stroke-width="4" stroke-linejoin="round"/>
      <path d="M31 85h58M35 93h50" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"/>
      <path d="M31 75c0-15 12-27 27-27" fill="none" stroke="#273469" stroke-width="5" stroke-linecap="round"/>
      <circle cx="59" cy="48" r="3" fill="#273469"/>
    `),

    read: wrap('0 0 120 120', `
      <circle cx="60" cy="60" r="53" fill="#e9e6ff"/>
      <path d="M17 38c16-5 31-2 43 8v51c-12-10-27-13-43-8z" fill="#8bd5ff" stroke="#273469" stroke-width="4" stroke-linejoin="round"/>
      <path d="M103 38c-16-5-31-2-43 8v51c12-10 27-13 43-8z" fill="#ffb3c7" stroke="#273469" stroke-width="4" stroke-linejoin="round"/>
      <path d="M60 46v51M27 51c9-1 17 1 24 5M27 61c9-1 17 1 24 5M69 56c7-4 15-6 24-5M69 66c7-4 15-6 24-5" fill="none" stroke="#273469" stroke-width="3" stroke-linecap="round" opacity=".65"/>
      ${star(60, 23, .62)}
    `),

    water: wrap('0 0 120 120', `
      <circle cx="60" cy="60" r="53" fill="#e2f8ff"/>
      <path d="M38 30h44l-5 68c-.5 6-5 10-11 10H54c-6 0-10.5-4-11-10z" fill="#fff" stroke="#273469" stroke-width="4" stroke-linejoin="round"/>
      <path d="M42 56h36l-3 41c-.3 4-3 6-7 6H52c-4 0-6.7-2-7-6z" fill="#78c9ff" stroke="#273469" stroke-width="3.5"/>
      <path d="M35 31c0-7 7-11 14-8h22c7-3 14 1 14 8" fill="none" stroke="#273469" stroke-width="4" stroke-linecap="round"/>
      <circle cx="55" cy="68" r="3" fill="#fff"/><circle cx="69" cy="80" r="4" fill="#fff" opacity=".8"/>
      <path d="M84 42c8 11 10 17 2 23-8-6-7-12-2-23Z" fill="#ffd568" stroke="#273469" stroke-width="3.5" stroke-linejoin="round"/>
      ${star(24, 37, .42)}
    `),

    icecream: wrap('0 0 120 120', `
      <circle cx="60" cy="60" r="53" fill="#fff0f5"/>
      <path d="M42 58h39L62 108c-1 3-4 3-5 0z" fill="#f4b45d" stroke="#273469" stroke-width="4" stroke-linejoin="round"/>
      <path d="M48 68l17 18M57 62l17 19M74 64 58 86" stroke="#b97537" stroke-width="3" stroke-linecap="round"/>
      <circle cx="48" cy="48" r="20" fill="#ff9db7" stroke="#273469" stroke-width="4"/>
      <circle cx="73" cy="48" r="20" fill="#fff" stroke="#273469" stroke-width="4"/>
      <circle cx="60" cy="31" r="20" fill="#9fe3d1" stroke="#273469" stroke-width="4"/>
      <path d="M53 29c3-3 8-3 11 0" fill="none" stroke="#273469" stroke-width="3" stroke-linecap="round"/>
      ${star(94, 24, .48)}
    `),

    movie: wrap('0 0 120 120', `
      <circle cx="60" cy="60" r="53" fill="#e8e5ff"/>
      <path d="M23 40h70v55H23z" fill="#fff" stroke="#273469" stroke-width="4" stroke-linejoin="round"/>
      <path d="m23 40 8-14 70 8-8 15z" fill="#ff8ca7" stroke="#273469" stroke-width="4" stroke-linejoin="round"/>
      <path d="m38 28 8 13M58 31l8 13M78 34l8 13" stroke="#273469" stroke-width="4"/>
      <path d="m53 53 23 15-23 15z" fill="#ffd568" stroke="#273469" stroke-width="4" stroke-linejoin="round"/>
      <path d="M19 104c16-7 31-7 43 0 12-7 27-7 43 0" fill="none" stroke="#8b7be8" stroke-width="5" stroke-linecap="round"/>
      ${star(23, 24, .46)}
    `),

    park: wrap('0 0 120 120', `
      <circle cx="60" cy="60" r="53" fill="#e8f8e8"/>
      <path d="M25 103h72" stroke="#273469" stroke-width="5" stroke-linecap="round"/>
      <path d="M40 101V59h39v42M40 59c0-9 7-16 16-16h37v16M74 43V26M62 43V26" fill="#ffd568" stroke="#273469" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M86 58 58 101c-7 10-24 1-17-9l23-34Z" fill="#8bd5ff" stroke="#273469" stroke-width="4" stroke-linejoin="round"/>
      <path d="M43 59h35" stroke="#273469" stroke-width="4" stroke-linecap="round"/>
      <circle cx="27" cy="55" r="14" fill="#78d4a8" stroke="#273469" stroke-width="4"/>
      <path d="M27 68v33" stroke="#273469" stroke-width="5" stroke-linecap="round"/>
      <circle cx="36" cy="49" r="3" fill="#273469"/>
      ${star(93, 25, .45)}
    `),

    plushie: wrap('0 0 120 120', `
      <circle cx="60" cy="60" r="53" fill="#fff0f6"/>
      <path d="M39 39c-10-20 3-27 14-10M81 39c10-20-3-27-14-10" fill="#fff" stroke="#273469" stroke-width="4" stroke-linejoin="round"/>
      <path d="M40 38c-10-17 2-20 10-5M80 38c10-17-2-20-10-5" fill="#ffb3c7"/>
      <ellipse cx="60" cy="52" rx="29" ry="27" fill="#fff" stroke="#273469" stroke-width="4"/>
      <path d="M35 71c-11 14-7 34 9 32 5-1 8-6 8-12M85 71c11 14 7 34-9 32-5-1-8-6-8-12" fill="#fff" stroke="#273469" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="49" cy="51" r="3" fill="#273469"/><circle cx="71" cy="51" r="3" fill="#273469"/>
      <path d="m56 59 4 4 4-4M60 63v5M54 69c4 3 8 3 12 0" fill="none" stroke="#273469" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="41" cy="59" r="5" fill="#ffb3c7" opacity=".7"/><circle cx="79" cy="59" r="5" fill="#ffb3c7" opacity=".7"/>
      <path d="M60 84c-6 0-10 4-10 9s4 9 10 9 10-4 10-9-4-9-10-9Z" fill="#b7a8ff" stroke="#273469" stroke-width="3.5"/>
      ${star(93, 26, .45)}
    `),

    book: wrap('0 0 120 120', `
      <circle cx="60" cy="60" r="53" fill="#e9e7ff"/>
      <rect x="22" y="60" width="77" height="21" rx="4" fill="#8cd8c4" stroke="#273469" stroke-width="4"/>
      <rect x="26" y="40" width="69" height="22" rx="4" transform="rotate(-4 60 51)" fill="#ffd568" stroke="#273469" stroke-width="4"/>
      <rect x="20" y="67" width="80" height="22" rx="4" fill="#ff9bb5" stroke="#273469" stroke-width="4"/>
      <path d="M32 67v22M88 40v22M31 60v21M71 78h19M38 49h45" stroke="#fff" stroke-width="3.5" stroke-linecap="round" opacity=".8"/>
      ${star(57, 24, .65)}
    `),

    gift: wrap('0 0 120 120', `
      <circle cx="60" cy="60" r="53" fill="#efe9ff"/>
      <rect x="24" y="51" width="72" height="54" rx="6" fill="#a999f7" stroke="#273469" stroke-width="4"/>
      <rect x="19" y="39" width="82" height="22" rx="6" fill="#ff9bb5" stroke="#273469" stroke-width="4"/>
      <path d="M60 40v65" stroke="#ffd568" stroke-width="9"/><path d="M60 40v65" stroke="#273469" stroke-width="3"/>
      <path d="M58 39c-16-2-25-8-21-17 5-11 21 0 23 17ZM62 39c16-2 25-8 21-17-5-11-21 0-23 17Z" fill="#ffd568" stroke="#273469" stroke-width="4" stroke-linejoin="round"/>
      ${star(93, 25, .45)}
    `),

    cat: wrap('0 0 120 120', `
      <path d="M31 46 26 21l23 15c7-2 15-2 22 0l23-15-5 25c7 8 11 18 11 29 0 21-17 31-40 31S20 96 20 75c0-11 4-21 11-29Z" fill="#fff4dd" stroke="#273469" stroke-width="4" stroke-linejoin="round"/>
      <path d="m31 31 4 15 10-6M89 31l-4 15-10-6" fill="#ffb3c7"/>
      <path d="M34 59c4-6 12-6 16 0M70 59c4-6 12-6 16 0" fill="none" stroke="#273469" stroke-width="4" stroke-linecap="round"/>
      <path d="m56 71 4 4 4-4M60 75v5M51 83c6 5 12 5 18 0" fill="none" stroke="#273469" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M28 75 12 72M29 83l-15 4M92 75l16-3M91 83l15 4" stroke="#273469" stroke-width="3" stroke-linecap="round"/>
      <circle cx="45" cy="43" r="5" fill="#ffb3c7"/><circle cx="75" cy="43" r="5" fill="#ffb3c7"/>
    `),

    dog: wrap('0 0 120 120', `
      <path d="M34 40C20 28 12 44 19 62c3 8 10 13 17 10M86 40c14-12 22 4 15 22-3 8-10 13-17 10" fill="#c88f60" stroke="#273469" stroke-width="4" stroke-linejoin="round"/>
      <path d="M31 49c0-17 13-29 29-29s29 12 29 29v28c0 20-13 31-29 31S31 97 31 77Z" fill="#f4c58d" stroke="#273469" stroke-width="4"/>
      <path d="M34 38c1-15 12-23 26-23s25 8 26 23c-15-2-29-2-52 0Z" fill="#fff4dd" opacity=".8"/>
      <circle cx="46" cy="60" r="4" fill="#273469"/><circle cx="74" cy="60" r="4" fill="#273469"/>
      <ellipse cx="60" cy="75" rx="11" ry="8" fill="#273469"/>
      <path d="M60 83v6M49 92c7 5 15 5 22 0" fill="none" stroke="#273469" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M52 79c0 9 16 9 16 0" fill="#ff7898" stroke="#273469" stroke-width="2.5" stroke-linejoin="round"/>
      <circle cx="56" cy="32" r="8" fill="#c88f60" stroke="#273469" stroke-width="3"/>
    `),

    lizard: wrap('0 0 120 120', `
      <path d="M74 85c22 2 25 14 14 20-12 6-24-2-30-12" fill="#8cd8a7" stroke="#273469" stroke-width="4" stroke-linecap="round"/>
      <path d="M31 42c8-18 29-22 45-11 15 10 16 31 4 44-15 17-37 22-48 9-12-15-10-26-1-42Z" fill="#83d4a4" stroke="#273469" stroke-width="4"/>
      <path d="M43 40c-4-7-2-14 5-18 9 1 15 7 16 17M27 49c-11-6-17-2-18 5 5 8 13 10 23 6" fill="#83d4a4" stroke="#273469" stroke-width="4" stroke-linejoin="round"/>
      <circle cx="49" cy="31" r="3" fill="#273469"/><circle cx="60" cy="34" r="3" fill="#273469"/>
      <path d="M44 55c6-5 13-6 20-3" fill="none" stroke="#273469" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="42" cy="64" r="6" fill="#ffb3c7" opacity=".8"/>
      <path d="M34 76c15 12 31 12 48 0M40 70c3 16 5 24 8 27M72 69c-1 12-3 22-8 30M53 84c2 7 3 12 2 18" fill="none" stroke="#273469" stroke-width="4" stroke-linecap="round"/>
      <path d="M53 42c1-6 5-9 9-10M68 49c5-4 5-8 4-12M80 64c6-3 8-7 8-12M84 79c6-1 11-5 12-9" fill="none" stroke="#50a77e" stroke-width="4" stroke-linecap="round"/>
    `),

    princess: wrap('0 0 380 340', `
      <g opacity=".6" fill="#fff">
        <path d="M38 258V98l28-28 28 28v160Z" stroke="#b8ccff" stroke-width="4"/>
        <path d="M26 104 66 58l40 46M35 90h62M98 258V130l23-23 23 23v128Z" stroke="#b8ccff" stroke-width="4"/>
        <path d="M88 132 121 94l33 38M97 125h48M251 258V94l29-30 29 30v164Z" stroke="#b8ccff" stroke-width="4"/>
        <path d="M240 101 280 56l40 45M250 93h61M311 258v-97l20-19 20 19v97Z" stroke="#b8ccff" stroke-width="4"/>
        <path d="M302 162h49M312 154v18M326 154v18M341 154v18" stroke="#b8ccff" stroke-width="3"/>
        <path d="M54 128v38M70 128v38M110 154v30M125 154v30M270 125v43M286 125v43M326 193v25M341 193v25" stroke="#b8ccff" stroke-width="3"/>
      </g>
      <g fill="#fff" opacity=".85">
        <circle cx="68" cy="39" r="3"/><circle cx="125" cy="64" r="2.5"/><circle cx="219" cy="36" r="3"/>
        <circle cx="332" cy="50" r="3"/><circle cx="348" cy="119" r="2.5"/><circle cx="22" cy="177" r="2.5"/>
        <path d="M29 62v17M21 70h16M128 22v14M121 29h14M346 83v14M339 90h14M214 84v12M208 90h12" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
      </g>
      <ellipse cx="205" cy="319" rx="103" ry="13" fill="#6257c8" opacity=".13"/>
      <path d="M174 129c-49 35-71 111-89 172 46 20 129 20 180-1-12-60-34-135-74-171Z" fill="#91d9ff" stroke="#273469" stroke-width="5" stroke-linejoin="round"/>
      <path d="M188 134c12 49 16 105 9 165-19 9-35 13-49-1 15-56 24-111 22-165Z" fill="#c4edff" stroke="#38558a" stroke-width="3" opacity=".9"/>
      <path d="M112 276c41 16 91 15 138-6M109 292c48 17 97 15 144-6" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>
      <path d="M153 116c-8 19-22 27-38 23 12 13 28 14 45 4 13 11 29 10 43-1 19 11 37 7 47-7-15 0-24-7-29-20Z" fill="#edfaff" stroke="#273469" stroke-width="5" stroke-linejoin="round"/>
      <path d="M158 120c13 12 47 12 70-2l-5-54c-12-17-46-19-62 0Z" fill="#bdeaff" stroke="#273469" stroke-width="5" stroke-linejoin="round"/>
      <path d="M179 69c11 8 24 9 37 2l-12 10 12 9c-13-4-24-4-36 1l8-11Z" fill="#fff" opacity=".9"/>
      <path d="M150 45c10-21 39-27 58-17 13 7 24 19 29 39" fill="#f4f1ff" stroke="#273469" stroke-width="5" stroke-linecap="round"/>
      <path d="M154 51c-9 18-9 36-2 55M194 32c14 15 25 33 31 57M171 35c-5 17-3 35 7 55" fill="none" stroke="#c6c2e9" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="190" cy="68" rx="34" ry="38" fill="#ffe5d6" stroke="#273469" stroke-width="5"/>
      <path d="M157 55c5-26 27-37 50-29 15 5 25 17 27 34-19-3-39-16-49-30-1 15-11 24-28 25Z" fill="#f4f1ff" stroke="#273469" stroke-width="5" stroke-linejoin="round"/>
      <path d="M179 49c7-9 20-7 26 2M157 69c-1 33 5 57 20 72 11-6 15-18 13-34" fill="none" stroke="#273469" stroke-width="5" stroke-linecap="round"/>
      <path d="M202 93c-7 16-4 28 7 37M210 99c5-4 9-4 13 0M216 111c-5 3-9 3-13 0M222 131c-8 2-13 0-16-6" fill="none" stroke="#c6c2e9" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="177" cy="68" rx="4.5" ry="6" fill="#273469"/><ellipse cx="204" cy="68" rx="4.5" ry="6" fill="#273469"/>
      <path d="M163 61c6-4 12-3 16 1M201 61c4-4 11-5 16-1" fill="none" stroke="#273469" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M178 82c7 6 15 6 22 0" fill="none" stroke="#e56e8d" stroke-width="4" stroke-linecap="round"/>
      <circle cx="164" cy="82" r="7" fill="#ff9cb4" opacity=".55"/><circle cx="216" cy="82" r="7" fill="#ff9cb4" opacity=".55"/>
      <path d="M160 30 178 9l17 18 16-16 7 27-56 1Z" fill="#b6ecff" stroke="#273469" stroke-width="5" stroke-linejoin="round"/>
      <circle cx="179" cy="22" r="4" fill="#8ad7ff" stroke="#273469" stroke-width="2.5"/>
      <circle cx="213" cy="23" r="4" fill="#ff8ca7" stroke="#273469" stroke-width="2.5"/>
      <circle cx="195" cy="13" r="4" fill="#ffd568" stroke="#273469" stroke-width="2.5"/>
      <path d="M144 137c-35 21-54 46-61 76 12 11 28 12 45 2 17-11 34-26 50-43Z" fill="#a8e1ff" stroke="#273469" stroke-width="5" stroke-linejoin="round"/>
      <path d="M240 142c27 19 42 43 47 70-12 9-27 8-42-2-16-11-30-25-43-41Z" fill="#a8e1ff" stroke="#273469" stroke-width="5" stroke-linejoin="round"/>
      <path d="M148 135c11 12 26 20 47 23-1 16-15 29-34 26-12-2-21-10-25-23Z" fill="#6358cf" stroke="#273469" stroke-width="5" stroke-linejoin="round"/>
      <path d="M164 129h22l5 28-16 12-16-12Z" fill="#ffd568" stroke="#273469" stroke-width="4" stroke-linejoin="round"/>
      ${star(175, 145, .85, '#fff4b8')}
      <path d="M82 219c-12 4-18 13-18 24 8 2 15 1 22-4M278 217c12 4 18 13 17 24-8 2-15 1-21-5" fill="#ffe5d6" stroke="#273469" stroke-width="5" stroke-linecap="round"/>
      <path d="M74 212c0-27 23-41 47-29M289 210c3-27-20-43-46-34" fill="#bdeaff" stroke="#273469" stroke-width="5" stroke-linecap="round"/>
    `, 'princess-art')
  };
})();
