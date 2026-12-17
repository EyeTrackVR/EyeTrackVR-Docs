---
title: Install and Set Up the ETVR App
description: Install EyeTrackVR, set up your cameras and calibrate your eye tracking.
---

<script setup>
import ImageCard from '../../vue/images/ImageComponent.vue'
import { image_settings } from '../../static/image_settings'
</script>

# How to install and set up the EyeTrackVR app. {.text-[var(--font-accent)]}

This guide is for EyeTrackVR 0.3.0 and newer.

## Step 1: Install the EyeTrackVR app

Go to the latest [GitHub release](https://github.com/EyeTrackVR/EyeTrackVR/releases/latest) and download the build for your device.

- **Windows:** Run the Setup.exe installer and follow the prompts.
- **Desktop Linux (x86-64):** Extract the Linux archive, then run `./install.sh` from the extracted folder.
- **Steam Frame:** Import the Steam Frame ZIP into [FrameDrop](https://framedropvr.com/how-to). Open EyeTrackVR from your Steam library on the headset.

The Quest APK is a companion for forwarding external eye cameras to the desktop app. Sideload it onto your Quest using ADB or SideQuest. You'll still need the desktop app on your PC.

## Step 2: Set up your cameras

The setup wizard opens on first launch. To open it again, go to **Tracking** and press **Setup wizard**.

Choose your language and headset. Pick **EyeTrackVR Setup** if you use one separate camera per eye, or just one camera. Choose **Bigscreen Beyond** for the Beyond 2e, or **PSVR2 / Other Commercial** for a supported camera that shows both eyes in one image.

On **Connect your cameras**, pick the source for each eye, or the single source for a camera that shows both. If you only use one camera with EyeTrackVR Setup, leave the other eye set to **Not used**.

<ImageCard :options="image_settings.eyetrack_vr_030_camera_setup"/>

- If a USB camera doesn't show up, check the cable and press **Rescan**. For Wi-Fi cameras, make sure they're on the same network as your PC.
- If you know the camera address, you can type it in. You can also enter a serial port or USB camera number.
- If you're using the Quest companion, open it on the headset, choose a PC mode, then press **Rescan** on your PC.

On **Turn the cameras**, check that each preview shows the correct eye. If they're swapped, go back and press **Swap**. Use the rotation buttons to turn each picture upright.

Press **Finish** at the end of setup.

## Step 3: Calibrate your eyes

Put on your headset and check your camera feeds on the **Tracking** page.

Press **Start Calibration**. With NEXT, follow the dots in your headset to run Smart Calib. If it doesn't open, check that your VR runtime is running and **Use SteamVR overlay for calibration** is on under **Settings → Advanced settings**.

<ImageCard :options="image_settings.eyetrack_vr_030_tracking"/>

After calibration, open the **EyeTrackVR** tab in the SteamVR dashboard and turn on **Gaze marker**. Look around and check that the ring follows your gaze.

You can also use **Preview in Headset** under **Algorithms → Eye preview**.

<ImageCard :options="image_settings.eyetrack_vr_030_algorithms"/>
