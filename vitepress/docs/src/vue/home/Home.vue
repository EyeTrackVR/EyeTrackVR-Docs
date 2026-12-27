<script setup>
import { withBase } from 'vitepress'

/* The landing page. Plain content, in the order a newcomer needs it:
 * what this is, how it works, and the usual first questions.
 * Edit the lists below to change the page; styling lives at the bottom. */

const how = [
  {
    icon: 'camera',
    title: 'Cameras watch your eyes',
    text: 'A small camera for each eye sits inside the headset, lit by low-power infrared LEDs.',
  },
  {
    icon: 'device-desktop',
    title: 'Your PC does the tracking',
    text: 'The EyeTrackVR app receives video over USB or Wi-Fi and tracks your gaze and eyelid movement.',
  },
  {
    icon: 'device-vision-pro',
    title: 'Your avatar follows your gaze',
    text: 'The app sends the result over OSC to VRChat, or anything else that speaks OSC.',
  },
]

const questions = [
  {
    q: 'Will it fit my headset?',
    a: 'Very likely. It works with any headset the hardware fits inside, using a community mount or one you design yourself.',
    link: '/how_to_build/3d_printed_mounts',
    label: 'See the mounts',
  },
  {
    q: 'Is infrared light safe for my eyes?',
    a: 'Infrared can harm your eyes above a certain power. The official kits are designed around published exposure limits, so read the safety page before you power anything and never bypass a safety feature.',
    link: '/getting_started/led_safety',
    label: 'Read LED safety',
  },
  {
    q: 'What does it cost?',
    a: 'It depends on the boards and cameras you pick. The parts list prices every option.',
    link: '/how_to_build/part_list',
    label: 'Open the parts list',
  },
  {
    q: 'Where do my eye images go?',
    a: 'The app runs on your own PC and collects no data by default.',
  },
]
</script>

<template>
  <div class="etvr-home">
    <section class="hero">
      <div class="hero-text">
        <h1>Build your own<br><span>VR eye tracker.</span></h1>
        <p class="lede">
          Add eye tracking to your headset with two small cameras.
          Follow the guides from choosing parts to seeing your avatar move with you.
        </p>
        <div class="actions">
          <a class="btn primary" :href="withBase('/getting_started/intro')">
            <svg aria-hidden="true"><use :href="withBase('/home-icons.svg#book-2')" /></svg>
            Get started
          </a>
          <a class="btn" :href="withBase('/how_to_build/part_list')">
            <svg aria-hidden="true"><use :href="withBase('/home-icons.svg#cpu')" /></svg>
            Parts list
          </a>
        </div>
      </div>
      <figure class="hero-photo">
        <img
          :src="withBase('/imgs/tracker/kgZe9i6.jpg')"
          width="1063"
          height="700"
          alt="A fingertip pressing a small camera board onto a XIAO ESP32 Sense board"
        />
      </figure>
    </section>

    <section aria-labelledby="how">
      <h2 id="how">How it works</h2>
      <ol class="how">
        <li v-for="step in how" :key="step.title">
          <svg aria-hidden="true"><use :href="withBase('/home-icons.svg#' + step.icon)" /></svg>
          <h3>{{ step.title }}</h3>
          <p>{{ step.text }}</p>
        </li>
      </ol>
    </section>

    <section aria-labelledby="questions">
      <div class="section-head">
        <p class="eyebrow">Common questions</p>
        <h2 id="questions">Before you start</h2>
        <p>More answers in the <a :href="withBase('/misc/faq')">FAQ</a>.</p>
      </div>
      <dl class="questions">
        <div v-for="item in questions" :key="item.q">
          <dt>{{ item.q }}</dt>
          <dd>
            {{ item.a }}
            <a v-if="item.link" :href="withBase(item.link)">{{ item.label }}</a>
          </dd>
        </div>
      </dl>
    </section>

    <section class="community" aria-labelledby="community">
      <div>
        <p class="eyebrow">Community</p>
        <h2 id="community">Meet other builders.</h2>
        <p>
          Builders help each other out on Discord. The hardware, firmware and
          app are all on GitHub.
        </p>
      </div>
      <div class="actions">
        <a class="btn primary" href="https://discord.gg/kkXYbVykZX" target="_blank" rel="noreferrer">
          <svg aria-hidden="true"><use :href="withBase('/home-icons.svg#brand-discord')" /></svg>
          Join Discord
        </a>
        <a class="btn" href="https://github.com/EyeTrackVR" target="_blank" rel="noreferrer">
          <svg aria-hidden="true"><use :href="withBase('/home-icons.svg#brand-github')" /></svg>
          View source
        </a>
      </div>
    </section>
  </div>
</template>

<style scoped>
.etvr-home {
  max-width: 1080px;
  margin: 0 auto;
  padding: 0 24px;
  color: var(--vp-c-text-1);
}

section {
  padding: 56px 0;
  border-top: 1px solid var(--vp-c-divider);
}

section.hero {
  border-top: 0;
  padding: 56px 0 72px;
}

a {
  color: var(--vp-c-brand-1);
}

/* ------------------------------------------------------------------- type */

h1 {
  margin: 0;
  font-size: clamp(36px, 5.2vw, 54px);
  line-height: 1.06;
  font-weight: 700;
  letter-spacing: -0.025em;
  text-wrap: balance;
}

h1 span {
  color: var(--etvr-accent);
}

svg {
  width: 20px;
  height: 20px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.5;
  stroke-linecap: round;
  stroke-linejoin: round;
}

h2 {
  margin: 0;
  font-size: clamp(30px, 3.5vw, 40px);
  line-height: 1.1;
  font-weight: 700;
  letter-spacing: -0.015em;
}

h3 {
  margin: 0;
  font-size: 19px;
  line-height: 1.3;
  font-weight: 700;
}

p {
  margin: 0;
}

.lede {
  margin-top: 22px;
  max-width: 34em;
  font-size: 19px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.eyebrow {
  margin-bottom: 12px;
  color: var(--etvr-accent);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.section-head {
  max-width: 40em;
  margin-bottom: 28px;
}

.section-head h2 + p {
  margin-top: 8px;
  font-size: 17px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.section-head a,
.questions a {
  font-weight: 500;
  text-decoration: underline;
  text-decoration-thickness: 1px;
  text-underline-offset: 3px;
}

/* ------------------------------------------------------------------- hero */

.hero {
  display: grid;
  gap: 40px;
  align-items: center;
}

.hero-photo {
  margin: 0;
}

.hero-photo img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 14px;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 30px;
}

.btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 46px;
  padding: 0 20px;
  border: 1px solid var(--vp-c-border);
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition: background-color 0.15s, border-color 0.15s;
}

.btn:hover {
  border-color: var(--vp-c-text-3);
  background-color: var(--vp-c-bg-alt);
}

.btn.primary {
  border-color: transparent;
  background-color: var(--vp-button-brand-bg);
  color: var(--vp-button-brand-text);
}

.btn.primary:hover {
  background-color: var(--vp-button-brand-hover-bg);
}

/* ------------------------------------------------------------ how it works */

.how {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 28px;
  margin-top: 28px;
}

.how li {
  padding: 24px;
  background: var(--vp-c-bg-alt);
  border-radius: 16px;
}

.how svg {
  width: 32px;
  height: 32px;
  margin-bottom: 18px;
  color: var(--etvr-accent);
}

.how p {
  margin-top: 6px;
  font-size: 16px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

/* --------------------------------------------------------------- questions */

.questions {
  display: grid;
  column-gap: 48px;
  margin: 0;
}

.questions > div {
  border-top: 1px solid var(--vp-c-divider);
  padding-block: 24px;
}

.questions dt {
  font-size: 18px;
  font-weight: 700;
}

.questions dd {
  margin: 6px 0 0;
  font-size: 16px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

/* --------------------------------------------------------------- community */

.community {
  background: var(--vp-c-bg-alt);
  padding: clamp(24px, 4vw, 44px);
  border: 0;
  border-radius: 18px;
  display: grid;
  gap: 8px;
  align-items: center;
}

.community h2 + p {
  margin-top: 8px;
  max-width: 36em;
  font-size: 17px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.community .actions {
  margin-top: 16px;
}

/* ------------------------------------------------------------------ layout */

@media (min-width: 720px) {
  .how {
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }

  .questions {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 960px) {
  .etvr-home {
    padding: 0 32px;
  }

  section {
    padding: 72px 0;
  }

  section.hero {
    grid-template-columns: 1fr 1.12fr;
    gap: 44px;
    padding: 72px 0 96px;
  }

  .community {
    grid-template-columns: 1fr auto;
    gap: 40px;
  }

  .community .actions {
    margin-top: 0;
  }
}
@media (max-width: 580px) {
  .btn {
    flex: 1 0 auto;
    padding-inline: 12px;
  }
}

@media (prefers-reduced-motion: no-preference) {
  .hero-text, .hero-photo {
    animation: arrive 0.55s ease-out backwards;
  }

  .hero-photo {
    animation-delay: 0.12s;
  }
}

@keyframes arrive {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
}
</style>
