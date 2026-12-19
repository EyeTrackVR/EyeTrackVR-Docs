//https://vitepress.vuejs.org/config/theme-configs
//https://vitepress.vuejs.org/guide/theme-nav#navigation-links

//import MyLayout from '../../vue/MyLayout.vue'

const theme = {
  /* The white mark: on its rounded dark tile in light mode, on its own in
   * dark mode. */
  logo: {
    light: "/logo_tile.svg",
    dark: "/logo_no_bg.svg",

    alt: "EyeTrackVR Logo",
  },
  /* Rendered as the two-tone "EyeTrackVR Docs" wordmark by the Layout in
   * .vitepress/theme/index.ts - VitePress can only put plain text here. */
  siteTitle: false,
  lastUpdated: {
    text: "Last updated",
  },
  editLink: {
    pattern:
      "https://github.com/EyeTrackVR/EyeTrackVR-Docs/edit/main/vitepress/docs/src/pages/:path",
    text: "Edit this page on GitHub",
  },
  /* Note the footer will not show when sidebar is active */
  search: {
    provider: "local",
  },
  outline: "deep",
  footer: {
    message: "Released under the MIT License.",
    copyright: "Copyright © 2022-present ETVR",
  },
  nav: [
    { text: "Guide", link: "/getting_started/intro", activeMatch: "^/(getting_started|how_to_build|headset_guides|firmware_guide|software_guide|misc)/" },
    { text: "About", link: "/about" },
    { text: "Contact", link: "/contact" },
  ],
  sidebar: [
    {
      text: "Getting Started",
      collapsible: true,
      items: [
        { text: "Introduction", link: "/getting_started/intro" },
        { text: "LED Safety", link: "/getting_started/led_safety" },
      ],
    },
    {
      text: "How to Build",
      collapsible: true,
      items: [
        { text: "Parts List", link: "/how_to_build/part_list" },
        {
          text: "Preparing Cameras",
          link: "/how_to_build/preparing_cameras",
        },
        {
          text: "Preparing XIAO Sense ESP32",
          link: "/how_to_build/preparing_xiao",
        },
        {
          text: "LED Kit Setup",
          link: "/how_to_build/led_setup",
        },
        {
          text: "Preparing V5 LEDs",
          link: "/how_to_build/led_v5_setup",
        },
        {
          text: "Preparing V4 LEDs",
          link: "/how_to_build/led_v4_setup",
        },
        {
          text: "3D Printed Mounts",
          link: "/how_to_build/3d_printed_mounts",
        },
        {
          text: "V4 Full Build Guide WIP",
          link: "/how_to_build/v4_full_build",
        },
      ],
    },
    {
      text: "Headset Guides",
      collapsible: true,
      items: [
        { text: "What is This?", link: "/headset_guides/what_is_this.md" },
        { text: "Valve Index", link: "/headset_guides/valve_index.md" },
      ],
    },
    {
      text: "Firmware Guide",
      collapsible: true,
      items: [
        { text: "Introduction", link: "/firmware_guide/firmware" },
        { text: "Flashing Tool", link: "/firmware_guide/flashing_tool.md" },
        {
          text: "Flashing Tool Advanced options",
          link: "/firmware_guide/flashing_tool_advanced_options.md",
        },
        { text: "MDNS", link: "/firmware_guide/mdns" },
        { text: "REST API", link: "/firmware_guide/rest_api" },
      ],
    },
    {
      text: "Software Guide",
      collapsible: true,
      items: [
        {
          text: "Installing and setting up the ETVR App",
          link: "/software_guide/eyetrackvr_app_guide",
        },
        {
          text: "Building the app from source",
          link: "/software_guide/build_software",
        },
        {
          text: "Setting up OSC recenter/recalibrate",
          link: "/software_guide/osc_setup",
        },
        {
          text: "Setting up VRCFT - VRCFT Module",
          link: "/software_guide/VRCFT_tracking_module",
        },
      ],
    },
    {
      text: "Miscellaneous",
      collapsible: true,
      items: [
        { text: "JLC3DP 3D Printing Service", link: "/misc/jlc3dp" },
        { text: "VR Chat Avatar Setup", link: "/misc/vrc_avatar_setup" },
        {
          text: "How to Create your own Camera Mount",
          link: "/misc/creating_your_own_mount",
        },
        { text: "FAQ", link: "/misc/faq" },
      ],
    },
    {
      text: "Development",
      collapsible: true,
      items: [
        { text: "Docs", link: "/development/docs/dev_docs" },
        { text: "Edit Docs", link: "/development/docs/pages" },
        { text: "Standards", link: "/development/docs/standards" },
      ],
    },
    {
      text: "Archive",
      collapsible: true,
      items: [
        {
          text: "Setup Visual Studio Code environment",
          link: "/firmware_guide/setup_vscode",
        },
        {
          text: "Configuring Firmware",
          link: "/firmware_guide/configure_firmware",
        },
        { text: "Firmware Environments", link: "/firmware_guide/environments" },
        {
          text: "Uploading and Updating the Firmware",
          link: "/firmware_guide/upload_and_update_firmware",
        },
        {
          text: "Updating PlatformIO",
          link: "/firmware_guide/update_platformio",
        },
        {
          text: "Prepare to solder IR LED PCB V2's",
          link: "/archive/fox_ir_v2_build_instructions",
        },
        { text: "V3 Full Build Guide", link: "/how_to_build/full_build" },
        { text: "Part List (legacy)", link: "/how_to_build/parts_list" },
      ],
    },
  ],
  /* Line icons from /icons.svg instead of VitePress' filled glyphs. */
  socialLinks: [
    {
      icon: {
        svg: '<svg class="etvr-icon" aria-hidden="true"><use href="/icons.svg#github"></use></svg>',
      },
      link: "https://github.com/EyeTrackVR",
      ariaLabel: "GitHub",
    },
    {
      icon: {
        svg: '<svg class="etvr-icon" aria-hidden="true"><use href="/icons.svg#discord"></use></svg>',
      },
      link: "https://discord.gg/kkXYbVykZX",
      ariaLabel: "Discord",
    },
  ],
};

const ThemeSettings = {};

export { theme, ThemeSettings };
