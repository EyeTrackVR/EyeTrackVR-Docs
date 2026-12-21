---
title: 3D-Printed Camera Mounts
description: Community 3D-printed EyeTrackVR camera mounts for Valve Index, Quest, Pico, WMX and more, with the recommended print for each headset.
---

<script setup>
import Alerts from '../../vue/alerts/Alerts.vue'
import { alerts } from '../../static/alerts'
import PartsList from '../../vue/parts_list/PartsList.vue'
</script>

# 3D-Printed Mounts {.text-[var(--font-accent)]}


Mounts with a `★` next to them are the recommended mounts for the respective HMD. This is based on user feedback on what works best for most people.


<Alerts :options="alerts.parts_list_three">
    <template v-slot:content>
        <p>
        Keep in mind, some mounts only have the right (or left) version available. You may need to use Blender or a slicer to mirror the STL for the other side. 
        </p>
    </template>
</Alerts>

<PartsList />

## Don't see your headset?

There are almost certainly mounts in the Discord that have not been added here. Check out the `#community-mounts` forum for additional mounts [here](https://discord.gg/wqZnPxdQxf).
We are working on updating those mounts to be here as well, but **they are currently not all on this page**.
