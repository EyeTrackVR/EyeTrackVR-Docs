---
title: IR LED Eye Safety
description: "Near-eye infrared safety for EyeTrackVR: ICNIRP exposure limits, 850 nm emitter output numbers, and the rules for safe DIY LED kits."
---

# Near-Eye Infrared (IR) Emitter Safety

## Safety overview

**Please exercise caution when messing around with IR emitters.**

IR can be dangerous to your eyes once at a certain power level. **It is not recommended to use different emitters unless you know exactly what you are doing as it could result in harm to your eyes. If you doubt yourself or do not understand something, just do exactly what we do. Don't use different emitters, don't use different means of power, etc.**

::: danger
It is important that you DO NOT BYPASS OR SKIP ANY SAFETY FEATURES PUT IN PLACE. This can result in irreversible bodily harm.
:::

The safety measures were put in place to REDUCE the potential failure risk. All further safety responsibilities are on the user. This includes visually checking with an IR camera that the brightness is correct and that you do not feel warmth, excessive eye-strain or experience short-term effects after being exposed to the IR light (symptoms such as dark spots or dry/warm feeling eyes while actively using). While we have designed EyeTrackVR to be as safe as possible, we do not hold any responsibility for damage done.

[Our official kits](https://store.eyetrackvr.dev/) are made with known safe parts, undergo design testing to ensure failures are safe, and have calculated exposure numbers below.

-----

### Relevant Safety Limits

We design to the exposure limits in the ICNIRP *Guidelines on Limits of Exposure to Incoherent Visible and Infrared Radiation* (2013). LEDs are assessed as incoherent broadband sources (the matching product standard is IEC 62471), not as lasers under IEC 60825-1.

  - **Cornea and lens** (ICNIRP 2013, eqn 21): for exposures of 1000 seconds or longer, infrared irradiance at the eye is limited to **10 mW/cm²** (equivalent to 100 W/m²).
  - **Retina** (ICNIRP 2013, eqn 9): for near-infrared sources with a weak visual stimulus and exposures of 100 seconds or longer, radiance is limited to **6300/α W·m⁻²·sr⁻¹**, where α is the angular size of the source in radians (never taken as less than 11 mrad). For a small source such as an LED, this is equivalent to an irradiance of **5.4 mW/cm²** at the eye (derived in Appendix C).

EyeTrackVR emitters operate at **850 nm**, within the retinal hazard region.  
Our calculated worst case is below both limits:  
**≤ 2.13 mW/cm²** (V4, highest datasheet bin, every LED treated as directly in front of the eye at 1.5 cm). That is **4.7×** below the corneal limit and **2.5×** below the retinal equivalent.

-----

### Why Current (mA) Isn’t Enough

LED current (mA) is not a direct measure of safety. **Irradiance** (power per unit area) determines actual eye exposure.

For on-axis exposure calculations, we use the Inverse Square Law:

```
Irradiance E = Radiant Intensity Ie / r²
```

  - *Ie* = radiant intensity (in **mW/sr**, from datasheet)
  - *r* = distance from LED to cornea (1.5 cm, the worst case used throughout this page)

-----

## Hardware Exposure Calculations

### LED: XL‑3216HIRC‑850

| Datasheet Value             | Symbol              | Notes                              |
|-----------------------------|---------------------|-------------------------------------|
| Radiant intensity @ 20 mA   | *Ie₍20ₘₐ₎* = 5 mW/sr | Datasheet typical value (min 1, max 10), 120° viewing angle |
| Distance to eye             | *r* = 1.5 cm        | Applied to every LED, as if each sat directly in front of the eye |

Values are from the [XL-3216HIRC-850 datasheet](https://www.lcsc.com/datasheet/C965891.pdf).

The LEDs are mounted around the headset lens, so in a real headset each one sits farther from the eye and off to the side. Placing all of them directly in front of the eye at 1.5 cm is the worst case, and it is the assumption used for every calculation on this page. Real exposure is lower.

Radiant intensity scales roughly linearly with current:

```
Ie = Ie₍20ₘₐ₎ × (I_drive / 20 mA)
```

-----

### V3 Module (2 LEDs @ 3.2 mA each)

```
Ie_single  = 5 × (3.2 / 20) = 0.80 mW/sr
E_single   = 0.80 / (1.5)² = 0.356 mW/cm²
E_total    = 0.356 × 2 = 0.71 mW/cm²
→ ~7.1% of ICNIRP corneal limit
```

-----

### V4 Module (4 LEDs @ 2.4 mA each)

```
Ie_single  = 5 × (2.4 / 20) = 0.60 mW/sr
E_single   = 0.60 / (1.5)² = 0.267 mW/cm²
E_total    = 0.267 × 4 = 1.07 mW/cm²
→ ~10.7% of ICNIRP corneal limit
```

-----

### Worst-Case (High Bin) Calculations

LED makers sort finished LEDs into "bins" by measured output, because brightness varies from part to part. The datasheet lists three radiant intensity bins for this LED:

| Bin code | Radiant intensity @ 20 mA |
|----------|---------------------------|
| P1-1     | 1–3 mW/sr                 |
| P1-2     | 3–5 mW/sr                 |
| P1-3     | 5–10 mW/sr                |

The calculations above use the 5 mW/sr typical value. A kit could contain LEDs from the highest bin, so we conservatively recalculate with the datasheet maximum of **10 mW/sr @ 20 mA**:

#### V3 Max Bin (2 LEDs @ 3.2 mA):

```
Ie_single  = 10 × (3.2 / 20) = 1.60 mW/sr
E_single   = 1.60 / (1.5)² = 0.711 mW/cm²
E_total    = 0.711 × 2 = 1.42 mW/cm²
→ ~14.2% of ICNIRP corneal limit
```

#### V4 Max Bin (4 LEDs @ 2.4 mA):

```
Ie_single  = 10 × (2.4 / 20) = 1.20 mW/sr
E_single   = 1.20 / (1.5)² = 0.533 mW/cm²
E_total    = 0.533 × 4 = 2.13 mW/cm²
→ ~21.3% of ICNIRP corneal limit
→ ~39% of the retinal equivalent (Appendix C)
```

-----

## Your Responsibilities

1.  **Do not modify the hardware.** Changing components or resistors voids all safety guarantees and may lead to unsafe conditions.
2.  **Verify functionality before use.** Use an IR-sensitive camera to confirm all LEDs are on and of equal brightness and the view of your eye is not completely washed out.
3.  **Perform periodic inspections** to ensure IR emitters have not been damaged and remain at equal brightness.

-----

## Appendix A – Formula Summary

```
Ie              = Ie₍20ₘₐ₎ × I / 20 mA
E (per LED)     = Ie / r²
E_total         = E × (# of LEDs)
```

-----

## Appendix B – Source Guideline (ICNIRP 2013)

> “To avoid thermal injury of the cornea and possible delayed effects on the lens of the eye (cataractogenesis), infrared irradiance E<sub>IR</sub> in the wavelength range of 780 nm–3 µm (eqn 19) should be limited by the exposure limits … given in eqns (20) and (21)”

Eqn (21) sets that limit at 100 W m⁻² (10 mW cm⁻²) for exposures of 1000 s or longer.

> *ICNIRP Guidelines on Limits of Exposure to Incoherent Visible and Infrared Radiation*, Health Physics 105(1):74–96, 2013
> [PDF](https://www.icnirp.org/cms/upload/publications/ICNIRPVisible_Infrared2013.pdf)

The 2013 guideline also lets radiation between 780 and 1000 nm be weighted by 0.3 for this limit (eqn 19). We do not apply that factor, which makes the corneal comparison on this page about 3× more conservative.

The earlier 1997 edition, [*Guidelines on Limits of Exposure to Broad-Band Incoherent Optical Radiation (0.38 to 3 µm)*](https://docs.eyetrackvr.dev/safety/ICNIRP_optical_radiation.pdf), gives the same corneal limit.

-----

## Appendix C – Retinal Limit as an Equivalent Irradiance

The retinal limit is a radiance limit, while the rest of this page works in irradiance at the eye. ICNIRP 2013 allows the conversion: radiance averaged over an acceptance angle γ equals irradiance divided by the solid angle Ω = π·γ²/4. A source smaller than 11 mrad is averaged over 11 mrad, and α is set to 11 mrad.

```
L_limit   = 6300 / α                  (W·m⁻²·sr⁻¹, exposures ≥ 100 s)
α = γ     = 0.011 rad                 (smallest source size and averaging angle)
Ω         = π × 0.011² / 4 = 9.50 × 10⁻⁵ sr
E_limit   = (6300 / 0.011) × 9.50 × 10⁻⁵ = 54.4 W/m² = 5.44 mW/cm²
```

Three things make comparing our numbers with this value conservative:

  - **Source size.** For sources larger than 11 mrad the equivalent irradiance limit rises with source size, so 5.44 mW/cm² is the strictest case.
  - **Wavelength weighting.** The limit applies to radiance weighted by the retinal thermal hazard function R(λ) = 10^((700 − λ)/500), which is about 0.5 at 850 nm. We compare unweighted values.
  - **Number of LEDs.** The LEDs are spaced around the lens, so each one is imaged onto a different part of the retina and would be assessed on its own. We compare the sum of all LEDs instead.

```
V4 max bin, all LEDs summed:  2.13 / 5.44 = ~39% of the retinal equivalent
```

-----

If you have suggestions, believe these calculations are inaccurate, or wish to contribute improvements, please [open an issue on GitHub](https://github.com/EyeTrackVR/EyeTrackVR-Docs/issues). Your feedback helps us keep everyone safe.