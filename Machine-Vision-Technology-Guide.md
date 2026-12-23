# Machine Vision Technology and Application Guide

**Purpose.** A selection reference for the team's machine vision capability. It explains each acquisition technology, processing method and AI technique, and links them to use cases in inspection, dimensional measurement (CMM style), stereo and depth sensing, tracking and anomaly detection across metals, plastics and glass, textiles and web materials, food, packaging and electronics, and composites such as carbon fibre. Section [13](#13-sector-guide-aerospace-manufacturing) adds a sector guide for aerospace manufacturing, and section [14](#14-non-destructive-testing-ndt-technologies) covers non-destructive testing (NDT) technologies for flaws that vision cannot see.

> [!WARNING]
> **Draft v0.5, updated 23 December 2026. All performance figures are indicative.** Use them for orientation only, and confirm them against vendor datasheets and a feasibility trial before quoting them to a customer.
>
> - `[CONFIRM]` marks an item that needs input from the team.
> - **(2016 figure)** marks a product-level figure from the 2016/17 handbook that has probably changed. Treat it as a lower bound and check current datasheets.
>
> Every marked item is listed in the [marker register](#202-marker-register).

**Version history**

| Version | Date | Changes |
|---|---|---|
| v0.1 | – | First draft: acquisition technologies, processing, traditional and AI methods, material and task guides, matrices, checklists. |
| v0.2 | – | Added technical guidance from a published 2016/17 machine vision handbook on illumination, optics, cameras, acquisition, software and system integration. Its physical principles, rules of thumb and worked examples remain valid; its product-level figures are marked **(2016 figure)**. |
| v0.3 | 18 December 2026 | Added section [13](#13-sector-guide-aerospace-manufacturing), the aerospace sector guide, with checked standards sources. Navigation: full contents list, linked cross-references, quick selection table grouped by task with links to details, diagrams (workflow, sensor layouts, line scan, spectral bands, 3D ranges, lighting, pixels per feature), Mermaid flowcharts, and a marker register in section [20](#20-open-items-for-the-team). |
| v0.4 | 23 December 2026 | Added section [14](#14-non-destructive-testing-ndt-technologies), NDT technologies: method selection, principles, technology profiles grouped by detection zone (surface to internal), comparison matrix, links with vision and AI, emerging methods, standards and safety. The former sections 14 to 20 are now 15 to 21. Added 20 diagrams across the guide and a list of figures. |
| v0.5 | 23 December 2026 | Technical review. Corrected the laser triangulation formulas (4.7.2), infrared optics (4.6, 5.5), tracker descriptions (8.8) and fluorescent lamp life (5.8). Added diffraction limits (5.4), contrast to noise (4.0.2), foundation models and licensing (8.10), uncertainty and conformity decisions (12.2), regulation and cyber security (10.8), sample sizes for validation (18.2), TOFD, guided waves and NDT physics (14.2, 14.3.3). Updated camera interfaces (10.3), sensors and standards editions. |

---

## Contents

1. [How to use this guide](#1-how-to-use-this-guide)
2. [Quick selection guide](#2-quick-selection-guide)
3. [Decision flowcharts](#3-decision-flowcharts)
4. [Image acquisition technologies](#4-image-acquisition-technologies)
5. [Lighting and optics guidance](#5-lighting-and-optics-guidance)
6. [Image processing](#6-image-processing)
7. [Traditional machine vision](#7-traditional-machine-vision)
8. [AI methods for detection and classification](#8-ai-methods-for-detection-and-classification)
9. [Traditional versus AI, and hybrid approaches](#9-traditional-versus-ai-and-hybrid-approaches)
10. [Vision system architecture and integration](#10-vision-system-architecture-and-integration)
11. [Application guides by material](#11-application-guides-by-material)
12. [Application guides by task](#12-application-guides-by-task)
13. [Sector guide: aerospace manufacturing](#13-sector-guide-aerospace-manufacturing)
14. [Non-destructive testing (NDT) technologies](#14-non-destructive-testing-ndt-technologies)
15. [Technology versus use case matrix](#15-technology-versus-use-case-matrix)
16. [Cost, complexity and maturity](#16-cost-complexity-and-maturity)
17. [Performance summary (indicative)](#17-performance-summary-indicative)
18. [Validation, pitfalls and scoping checklist](#18-validation-pitfalls-and-scoping-checklist)
19. [Glossary and abbreviations](#19-glossary-and-abbreviations)
20. [Open items for the team](#20-open-items-for-the-team)
21. [Sources](#21-sources)

<details>
<summary><b>Full contents (all subsections)</b></summary>

- [1. How to use this guide](#1-how-to-use-this-guide)
- [2. Quick selection guide](#2-quick-selection-guide)
  - [2.1 Use case to technology (start here)](#21-use-case-to-technology-start-here)
  - [2.2 Sensor selection at a glance](#22-sensor-selection-at-a-glance)
- [3. Decision flowcharts](#3-decision-flowcharts)
  - [3.1 Which acquisition modality?](#31-which-acquisition-modality)
  - [3.2 Which depth or 3D technology?](#32-which-depth-or-3d-technology)
  - [3.3 Traditional vision, AI or hybrid?](#33-traditional-vision-ai-or-hybrid)
- [4. Image acquisition technologies](#4-image-acquisition-technologies)
  - [4.0 Camera and sensor fundamentals](#40-camera-and-sensor-fundamentals)
    - [4.0.1 Sensor technologies](#401-sensor-technologies)
    - [4.0.2 Noise, sensitivity and dynamic range](#402-noise-sensitivity-and-dynamic-range)
    - [4.0.3 Comparing cameras with EMVA 1288](#403-comparing-cameras-with-emva-1288)
    - [4.0.4 Camera features that affect inspection design](#404-camera-features-that-affect-inspection-design)
    - [4.0.5 Sizing resolution and exposure: worked examples](#405-sizing-resolution-and-exposure-worked-examples)
  - [4.1 Monochrome cameras](#41-monochrome-cameras)
  - [4.2 Colour cameras](#42-colour-cameras)
  - [4.3 Polarised cameras](#43-polarised-cameras)
  - [4.4 Line scan cameras (line scanners)](#44-line-scan-cameras-line-scanners)
  - [4.5 Hyperspectral imaging (and multispectral)](#45-hyperspectral-imaging-and-multispectral)
  - [4.6 Other spectral and thermal options (SWIR, NIR, UV, thermal)](#46-other-spectral-and-thermal-options-swir-nir-uv-thermal)
  - [4.7 Depth cameras and 3D sensing](#47-depth-cameras-and-3d-sensing)
    - [4.7.1 Structured light (fringe projection)](#471-structured-light-fringe-projection)
    - [4.7.2 Laser line triangulation (profilers)](#472-laser-line-triangulation-profilers)
    - [4.7.3 Passive stereo vision](#473-passive-stereo-vision)
    - [4.7.4 Active stereo and infrared depth cameras](#474-active-stereo-and-infrared-depth-cameras)
    - [4.7.5 Time of flight (ToF)](#475-time-of-flight-tof)
    - [4.7.6 Photometric stereo](#476-photometric-stereo)
    - [4.7.7 Deflectometry](#477-deflectometry)
    - [4.7.8 Other 3D options (brief)](#478-other-3d-options-brief)
    - [4.7.9 3D technology comparison](#479-3d-technology-comparison)
  - [4.8 Specialist cameras](#48-specialist-cameras)
- [5. Lighting and optics guidance](#5-lighting-and-optics-guidance)
  - [5.1 Lighting techniques](#51-lighting-techniques)
  - [5.2 Lighting choices by surface type](#52-lighting-choices-by-surface-type)
  - [5.3 Wavelength and colour](#53-wavelength-and-colour)
  - [5.4 Resolution and optics sizing](#54-resolution-and-optics-sizing)
  - [5.5 Lens types](#55-lens-types)
  - [5.6 Sensor formats and lens mounts](#56-sensor-formats-and-lens-mounts)
  - [5.7 Optical filters](#57-optical-filters)
  - [5.8 Light sources and lighting control](#58-light-sources-and-lighting-control)
  - [5.9 Illumination safety](#59-illumination-safety)
- [6. Image processing](#6-image-processing)
  - [6.1 Processing toolbox](#61-processing-toolbox)
  - [6.2 Practical guidance](#62-practical-guidance)
  - [6.3 Where processing runs](#63-where-processing-runs)
- [7. Traditional machine vision](#7-traditional-machine-vision)
- [8. AI methods for detection and classification](#8-ai-methods-for-detection-and-classification)
  - [8.1 Choosing the task type](#81-choosing-the-task-type)
  - [8.2 Classification](#82-classification)
  - [8.3 Object detection](#83-object-detection)
  - [8.4 Semantic, instance and panoptic segmentation](#84-semantic-instance-and-panoptic-segmentation)
  - [8.5 Key point detection](#85-key-point-detection)
  - [8.6 OCR and code reading](#86-ocr-and-code-reading)
  - [8.7 Anomaly detection (unsupervised and semi supervised)](#87-anomaly-detection-unsupervised-and-semi-supervised)
  - [8.8 Tracking](#88-tracking)
  - [8.9 AI practicalities](#89-ai-practicalities)
  - [8.10 Foundation models, few labels and licensing](#810-foundation-models-few-labels-and-licensing)
- [9. Traditional versus AI, and hybrid approaches](#9-traditional-versus-ai-and-hybrid-approaches)
- [10. Vision system architecture and integration](#10-vision-system-architecture-and-integration)
  - [10.1 Types of vision system](#101-types-of-vision-system)
  - [10.2 Integration with the factory](#102-integration-with-the-factory)
  - [10.3 Camera interfaces and standards](#103-camera-interfaces-and-standards)
  - [10.4 Robust image acquisition and synchronisation](#104-robust-image-acquisition-and-synchronisation)
  - [10.5 Vision computers](#105-vision-computers)
  - [10.6 Cabling](#106-cabling)
  - [10.7 User control, audit trail and maintenance](#107-user-control-audit-trail-and-maintenance)
  - [10.8 Regulation and cyber security](#108-regulation-and-cyber-security)
- [11. Application guides by material](#11-application-guides-by-material)
  - [11.1 Metals and machined parts](#111-metals-and-machined-parts)
  - [11.2 Plastics, glass and transparent materials](#112-plastics-glass-and-transparent-materials)
  - [11.3 Textiles, paper and web materials](#113-textiles-paper-and-web-materials)
  - [11.4 Food](#114-food)
  - [11.5 Packaging](#115-packaging)
  - [11.6 Electronics](#116-electronics)
  - [11.7 Composites and carbon fibre](#117-composites-and-carbon-fibre)
- [12. Application guides by task](#12-application-guides-by-task)
  - [12.1 Surface and cosmetic inspection](#121-surface-and-cosmetic-inspection)
  - [12.2 Dimensional measurement and CMM style tasks](#122-dimensional-measurement-and-cmm-style-tasks)
  - [12.3 Stereo vision and depth data](#123-stereo-vision-and-depth-data)
  - [12.4 Tracking](#124-tracking)
  - [12.5 Anomaly detection across materials and colours](#125-anomaly-detection-across-materials-and-colours)
  - [12.6 Colour inspection](#126-colour-inspection)
  - [12.7 Process diagnostics and high speed events](#127-process-diagnostics-and-high-speed-events)
- [13. Sector guide: aerospace manufacturing](#13-sector-guide-aerospace-manufacturing)
  - [13.1 Aerospace materials and how they image](#131-aerospace-materials-and-how-they-image)
  - [13.2 Defect types and how to detect them](#132-defect-types-and-how-to-detect-them)
  - [13.3 Primary aerospace use cases](#133-primary-aerospace-use-cases)
  - [13.4 Key technical challenges and how to address them](#134-key-technical-challenges-and-how-to-address-them)
  - [13.5 Quality standards, certification and validation](#135-quality-standards-certification-and-validation)
  - [13.6 Scoping questions for aerospace projects](#136-scoping-questions-for-aerospace-projects)
  - [13.7 Recommended starting configurations](#137-recommended-starting-configurations)
- [14. Non-destructive testing (NDT) technologies](#14-non-destructive-testing-ndt-technologies)
  - [14.1 Choosing an NDT method](#141-choosing-an-ndt-method)
  - [14.2 Principles and detection zones](#142-principles-and-detection-zones)
  - [14.3 Technology profiles](#143-technology-profiles)
    - [14.3.1 Group A: surface only](#1431-group-a-surface-only)
    - [14.3.2 Group B: surface and near surface](#1432-group-b-surface-and-near-surface)
    - [14.3.3 Group C: subsurface and internal](#1433-group-c-subsurface-and-internal)
    - [14.3.4 Group D: whole part or active flaws](#1434-group-d-whole-part-or-active-flaws)
  - [14.4 Materials, coatings and access](#144-materials-coatings-and-access)
  - [14.5 NDT comparison matrix](#145-ndt-comparison-matrix)
  - [14.6 Combining NDT with machine vision and AI](#146-combining-ndt-with-machine-vision-and-ai)
  - [14.7 Emerging NDT technologies](#147-emerging-ndt-technologies)
  - [14.8 NDT standards, qualification and safety](#148-ndt-standards-qualification-and-safety)
  - [14.9 NDT scoping questions and pitfalls](#149-ndt-scoping-questions-and-pitfalls)
- [15. Technology versus use case matrix](#15-technology-versus-use-case-matrix)
  - [15.1 Acquisition technologies](#151-acquisition-technologies)
  - [15.2 Methods versus tasks](#152-methods-versus-tasks)
- [16. Cost, complexity and maturity](#16-cost-complexity-and-maturity)
- [17. Performance summary (indicative)](#17-performance-summary-indicative)
- [18. Validation, pitfalls and scoping checklist](#18-validation-pitfalls-and-scoping-checklist)
  - [18.1 Project scoping checklist](#181-project-scoping-checklist)
  - [18.2 Acceptance criteria and validation](#182-acceptance-criteria-and-validation)
  - [18.3 Common pitfalls](#183-common-pitfalls)
- [19. Glossary and abbreviations](#19-glossary-and-abbreviations)
- [20. Open items for the team](#20-open-items-for-the-team)
  - [20.1 Actions](#201-actions)
  - [20.2 Marker register](#202-marker-register)
  - [20.3 Team capability mapping template](#203-team-capability-mapping-template)
- [21. Sources](#21-sources)

</details>

<details>
<summary><b>List of figures</b></summary>

| Figure | Section |
|---|---|
| Selection workflow | [1. How to use this guide](#1-how-to-use-this-guide) |
| Shutter type and motion blur | [4.0.1 Sensor technologies](#401-sensor-technologies) |
| Sensor pixel layouts | [4.2 Colour cameras](#42-colour-cameras) |
| What a polarised camera measures | [4.3 Polarised cameras](#43-polarised-cameras) |
| Area scan and line scan | [4.4 Line scan cameras (line scanners)](#44-line-scan-cameras-line-scanners) |
| Hyperspectral data cube | [4.5 Hyperspectral imaging (and multispectral)](#45-hyperspectral-imaging-and-multispectral) |
| Spectral bands | [4.6 Other spectral and thermal options (SWIR, NIR, UV, thermal)](#46-other-spectral-and-thermal-options-swir-nir-uv-thermal) |
| Six 3D sensing principles | [4.7 Depth cameras and 3D sensing](#47-depth-cameras-and-3d-sensing) |
| 3D accuracy charts | [4.7.3 Passive stereo vision](#473-passive-stereo-vision) |
| 3D accuracy and range map | [4.7.9 3D technology comparison](#479-3d-technology-comparison) |
| Lighting techniques | [5.1 Lighting techniques](#51-lighting-techniques) |
| Pixels per feature | [5.4 Resolution and optics sizing](#54-resolution-and-optics-sizing) |
| Field of view and depth of field | [5.4 Resolution and optics sizing](#54-resolution-and-optics-sizing) |
| Standard and telecentric lenses | [5.5 Lens types](#55-lens-types) |
| Image processing steps | [6.1 Processing toolbox](#61-processing-toolbox) |
| AI task types | [8.1 Choosing the task type](#81-choosing-the-task-type) |
| Hybrid inspection flow | [9. Traditional versus AI, and hybrid approaches](#9-traditional-versus-ai-and-hybrid-approaches) |
| Parts of a vision station | [10. Vision system architecture and integration](#10-vision-system-architecture-and-integration) |
| Trigger and reject timing | [10.4 Robust image acquisition and synchronisation](#104-robust-image-acquisition-and-synchronisation) |
| Accuracy and repeatability | [12.2 Dimensional measurement and CMM style tasks](#122-dimensional-measurement-and-cmm-style-tasks) |
| Probability of detection | [13.5 Quality standards, certification and validation](#135-quality-standards-certification-and-validation) |
| Eddy current depth | [14.2 Principles and detection zones](#142-principles-and-detection-zones) |
| CT magnification | [14.2 Principles and detection zones](#142-principles-and-detection-zones) |
| NDT detection zones | [14.3 Technology profiles](#143-technology-profiles) |
| Six NDT principles | [14.3 Technology profiles](#143-technology-profiles) |
| Ultrasonic beam direction | [14.3.3 Group C: subsurface and internal](#1433-group-c-subsurface-and-internal) |
| Decision threshold | [18.2 Acceptance criteria and validation](#182-acceptance-criteria-and-validation) |

</details>

---

## 1. How to use this guide

**Start from the problem, not the sensor.** Most failed vision projects choose a camera first and discover later that the defect was never visible. The recommended order is:

1. **Define what must be detected or measured** (defect type, size, tolerance, material, surface finish, speed, throughput).
2. **Make it visible** (choose lighting, wavelength, polarisation and geometry so the feature has contrast). This is usually the largest lever on success.
3. **Choose the sensor** (monochrome, colour, polarised, line scan, hyperspectral, depth).
4. **Choose the method** (traditional rules, AI, or a hybrid).
5. **Validate** against agreed acceptance criteria (false reject, escape rate, measurement repeatability).

![Five step workflow: define, make it visible, choose the sensor, choose the method, validate](images/selection-workflow.svg)

**Reading the tables.**

| Symbol | Meaning |
|---|---|
| ●●● | Strong fit, usually the first choice |
| ●● | Good fit, depends on conditions |
| ● | Possible, but with significant limits or better alternatives |
| – | Poor fit or not applicable |

**Golden rules**

- If a human inspector cannot see the feature under any lighting, a camera is unlikely to either, unless a different wavelength, polarisation or 3D modality reveals it.
- Contrast beats resolution. Better lighting is cheaper than more megapixels.
- Information that the image does not contain cannot be recovered by any algorithm. If an inspection needs several stages of preprocessing before analysis, revisit the lighting first: a better image is usually faster and more stable than extra software.
- A camera sees only the light that reaches it from the object, so controlling illumination controls how the object appears. Ambient light is rarely acceptable.
- Pixels per smallest defect or tolerance matters more than total resolution (see section [5.4](#54-resolution-and-optics-sizing)).
- Be realistic about the accuracy you specify. Required accuracy has a large effect on system cost, and requirements tend to grow during integration, so leave spare processing capacity.
- Use the simplest method that meets the requirement. AI is powerful for variable appearance, but rule based methods are more predictable and easier to validate.
- Plan for variation: part tolerance, surface finish batches, ambient light, wear, contamination and operator changes.

[↑ Back to contents](#contents)

---

## 2. Quick selection guide

### 2.1 Use case to technology (start here)

**Surface or subsurface?** Decide this first.

| Where is the feature or flaw? | Go to |
|---|---|
| **On the exposed surface, and visible** under some lighting, wavelength or 3D method | The vision tables below, starting with [Surface defects](#surface-defects) or [Dimensions and 3D](#dimensions-and-3d) |
| **On the surface, but too tight to image or under paint** | [Flaws vision cannot see (NDT)](#flaws-vision-cannot-see-ndt), then [14.3](#143-technology-profiles) groups A and B |
| **Below the surface or inside the part** | [Flaws vision cannot see (NDT)](#flaws-vision-cannot-see-ndt), then [14.3](#143-technology-profiles) group C |
| **Not known: is the whole part sound?** | [14.3.4](#1434-group-d-whole-part-or-active-flaws) |

Find the closest row, then follow the **Details** links for the full guidance. Jump to: [Presence, counting and tracking](#presence-counting-and-tracking) · [Surface defects](#surface-defects) · [Transparent materials](#transparent-materials) · [Dimensions and 3D](#dimensions-and-3d) · [Colour and spectral](#colour-and-spectral) · [Codes, text and labels](#codes-text-and-labels) · [Webs and fast lines](#webs-and-fast-lines) · [Aerospace](#aerospace) · [Flaws vision cannot see (NDT)](#flaws-vision-cannot-see-ndt)

#### Presence, counting and tracking

| Use case | First choice acquisition | Typical lighting | Method | Notes | Details |
|---|---|---|---|---|---|
| Presence, absence, counting of parts | Monochrome area scan | Diffuse or backlight | Traditional (blob, pattern match) | Add colour only if colour is the discriminator | [7](#7-traditional-machine-vision), [4.1](#41-monochrome-cameras) |
| Tracking parts, counting, ejection timing | Area scan with fast shutter | Strobed light | Detection plus tracker, encoder sync | Global shutter preferred | [12.4](#124-tracking), [8.8](#88-tracking) |
| Intermittent high speed machine faults | High speed camera with ring buffer | High power, often strobed | Offline review, motion analysis | Records before and after a trigger event | [12.7](#127-process-diagnostics-and-high-speed-events), [4.8](#48-specialist-cameras) |

#### Surface defects

| Use case | First choice acquisition | Typical lighting | Method | Notes | Details |
|---|---|---|---|---|---|
| Surface scratches, dents, pits on metal | Monochrome area scan or line scan | Dark field, low angle, dome, coaxial | AI segmentation or classical thresholding | Specular parts need careful lighting geometry | [11.1](#111-metals-and-machined-parts), [12.1](#121-surface-and-cosmetic-inspection) |
| Shallow dents on flat reflective parts (coin cells, polished plates) | Monochrome area scan | Collimated coaxial | Traditional thresholding | Dents reflect light out of the lens and appear dark | [5.1](#51-lighting-techniques), [11.1](#111-metals-and-machined-parts) |
| Wrinkled or embossed reflective packaging (printed foil, blister packs) | Monochrome or colour | Advanced coaxial, dome or flat dome | Traditional plus AI | Floods the surface evenly from all angles | [5.1](#51-lighting-techniques), [11.5](#115-packaging) |
| Topography of shiny machined parts (few µm defects) | Monochrome with multi direction dome | Shape from shading (4 directional images) | Classical tools on slope, curvature and texture images | Bridges 2D speed and 3D detail | [4.7.6](#476-photometric-stereo) |
| Glare on shiny or wrapped surfaces | Polarised camera or cross polarised lighting | Diffuse with polarisers | Traditional or AI | Polarisation suppresses specular reflection | [4.3](#43-polarised-cameras) |
| Fibre orientation and ply defects (carbon fibre) | Line scan or area scan, polarised | Directional low angle plus polarisation | AI segmentation, classical texture | Dark, anisotropic surface | [11.7](#117-composites-and-carbon-fibre) |
| Unknown or rare defects, little defect data | Any, driven by visibility | As per material | Unsupervised anomaly detection | Needs good "normal" samples | [8.7](#87-anomaly-detection-unsupervised-and-semi-supervised), [12.5](#125-anomaly-detection-across-materials-and-colours) |

#### Transparent materials

| Use case | First choice acquisition | Typical lighting | Method | Notes | Details |
|---|---|---|---|---|---|
| Transparent items (glass, clear plastic) | Mono or polarised | Backlight, dark field, crossed polarisers | Traditional or AI | Visible stress via birefringence | [11.2](#112-plastics-glass-and-transparent-materials), [4.3](#43-polarised-cameras) |
| Stress and strain in glass or plastics | Polarised camera or crossed polarisers | Diffuse backlight | Traditional | Reveals residual stress patterns | [4.3](#43-polarised-cameras), [11.2](#112-plastics-glass-and-transparent-materials) |
| Scratches inside transparent parts, embossed text on clear plastic | Monochrome | Dark field backlight or edge injected (transmissive) light | Traditional | Shallow depth of field separates upper and lower surfaces | [11.2](#112-plastics-glass-and-transparent-materials), [5.1](#51-lighting-techniques) |

#### Dimensions and 3D

| Use case | First choice acquisition | Typical lighting | Method | Notes | Details |
|---|---|---|---|---|---|
| 2D gauging of silhouettes (diameter, length) | Monochrome with telecentric lens | Telecentric backlight | Traditional (subpixel edges) | Highest repeatability for 2D dimensions | [5.5](#55-lens-types), [12.2](#122-dimensional-measurement-and-cmm-style-tasks) |
| Wire, rod or tube diameter while the part vibrates | Monochrome with telecentric lens | Collimated (telecentric) backlight | Subpixel edge gauging | Magnification stays constant as distance changes | [5.5](#55-lens-types), [12.2](#122-dimensional-measurement-and-cmm-style-tasks) |
| Bent pins and connector alignment | Monochrome with telecentric lens | Backlight or focused light on the pins | Traditional gauging | Standard lenses make pins appear to fan out | [5.5](#55-lens-types), [11.6](#116-electronics) |
| Dimensional measurement for CMM style tasks | Structured light, laser scanner, telecentric 2D | Blue light or laser | 3D metrology software | Traceable calibration is critical | [12.2](#122-dimensional-measurement-and-cmm-style-tasks) |
| 3D form, height, flatness, volume | Structured light or laser triangulation | Projected pattern or laser line | 3D traditional plus AI | Choose by field of view and accuracy | [3.2](#32-which-depth-or-3d-technology), [4.7](#47-depth-cameras-and-3d-sensing) |
| Large scene depth, bin picking, robot guidance | Structured light, active stereo or ToF | IR projector | 3D plus AI detection and pose | Depth quality varies by surface | [4.7.4](#474-active-stereo-and-infrared-depth-cameras), [4.7.5](#475-time-of-flight-tof) |
| Passive depth in textured scenes | Stereo camera pair | Even diffuse light | Stereo matching | Needs texture or projected pattern | [4.7.3](#473-passive-stereo-vision), [12.3](#123-stereo-vision-and-depth-data) |

#### Colour and spectral

| Use case | First choice acquisition | Typical lighting | Method | Notes | Details |
|---|---|---|---|---|---|
| Colour matching and colour defects | Calibrated colour camera | Stable diffuse, D65 or defined illuminant | Traditional (ΔE) plus AI | Needs colour calibration and lighting control | [4.2](#42-colour-cameras), [12.6](#126-colour-inspection) |
| Material identification, sorting, contamination | Hyperspectral (VNIR or SWIR) | Broadband, stable | Spectral classification (PCA, PLS, CNN) | Costly, data heavy | [4.5](#45-hyperspectral-imaging-and-multispectral) |
| Moisture, sugar, fat, foreign body in food | Hyperspectral or NIR/SWIR | Broadband halogen or LED | Spectral models | Calibration per product | [4.5](#45-hyperspectral-imaging-and-multispectral), [11.4](#114-food) |
| Features under a surface or under print | Dual sensor RGB plus NIR camera, SWIR | NIR or SWIR | Traditional or AI | Longer wavelengths penetrate further into many materials | [4.6](#46-other-spectral-and-thermal-options-swir-nir-uv-thermal), [4.8](#48-specialist-cameras) |

#### Codes, text and labels

| Use case | First choice acquisition | Typical lighting | Method | Notes | Details |
|---|---|---|---|---|---|
| Text, codes, labels, serial numbers | Monochrome or colour area scan | Diffuse or dark field for engraved marks | OCR, OCV, barcode readers | Direct part marks need special lighting | [8.6](#86-ocr-and-code-reading) |
| Black print on multi coloured items | Monochrome | Infrared illumination | Traditional or OCR | IR flattens colour differences so print stands out | [5.3](#53-wavelength-and-colour), [4.6](#46-other-spectral-and-thermal-options-swir-nir-uv-thermal) |
| Text on curved labels or around a circle | Area scan | Diffuse or dome | De-warp or polar unwrap, then OCR | Unwrapping lets OCR read straight text | [8.6](#86-ocr-and-code-reading), [6.1](#61-processing-toolbox) |
| Code quality grading for print or DPM | Area scan with verifier optics | Per standard | Code verification and grading | Reading a code is not the same as grading it | [8.6](#86-ocr-and-code-reading), [7](#7-traditional-machine-vision) |

#### Webs and fast lines

| Use case | First choice acquisition | Typical lighting | Method | Notes | Details |
|---|---|---|---|---|---|
| Continuous web, film, textile, paper | Line scan (mono or colour) | Line light, bright or dark field, transmitted | Traditional plus AI | Encoder synchronisation is essential | [4.4](#44-line-scan-cameras-line-scanners), [11.3](#113-textiles-paper-and-web-materials) |
| Fast conveyor, long or large objects | Line scan | Line light | Traditional or AI | Object motion forms the second axis | [4.4](#44-line-scan-cameras-line-scanners) |
| Wide flat material with little installation space | Contact image sensor (CIS) | Integrated line light | Traditional plus AI | 1:1 telecentric view, very short working distance | [4.4](#44-line-scan-cameras-line-scanners) |
| Very fast web or low light line scan | TDI line scan | Line light | Traditional plus AI | Needs encoder sync and constant speed | [4.4](#44-line-scan-cameras-line-scanners) |

#### Aerospace

| Use case | First choice acquisition | Typical lighting | Method | Notes | Details |
|---|---|---|---|---|---|
| Aerospace: fastener and rivet flushness, gaps, collars | 3D laser profiler on end effector or handheld; multi angle 2D | Laser line; multi angle diffuse | 3D rule based measurement per fastener | – | [13.3](#133-primary-aerospace-use-cases) |
| Aerospace: AFP ply by ply layup verification | Laser profilers on the AFP head, line scan, polarisation, thermal | Laser line, low angle polarised | 3D gap and overlap measurement plus AI for FOD | – | [13.3](#133-primary-aerospace-use-cases), [11.7](#117-composites-and-carbon-fibre) |
| Aerospace: turbine blade surfaces and cooling holes | HDR camera on robot, blue light structured light | Dome photometric stereo; backlight or thermal flow test | AI candidates plus classical measurement, CAD comparison | – | [13.3](#133-primary-aerospace-use-cases), [13.7](#137-recommended-starting-configurations) |
| Aerospace: automated FPI indication evaluation | Camera matched to penetrant dye emission | UV-A LED, darkened booth, filters | Indication detection with inspector disposition | Must follow the accredited penetrant procedure | [13.3](#133-primary-aerospace-use-cases), [13.5](#135-quality-standards-certification-and-validation) |
| Aerospace: FOD and closure checks in enclosed structures | Area scan cameras, borescopes | Diffuse, integrated borescope light | Deep learning detection; archived closure images | Supports AS9146 FOD programmes | [13.3](#133-primary-aerospace-use-cases) |

#### Flaws vision cannot see (NDT)

| Use case | First choice technology | Alternative | Notes | Details |
|---|---|---|---|---|
| Surface cracks on bare metal | Fluorescent penetrant; magnetic particle on ferromagnetic steel | Eddy current | Penetrant needs coatings removed | [Penetrant](#penetrant-testing), [magnetic](#acfm-and-magnetic-methods) |
| Surface cracks under paint | Eddy current array | ACFM | Conductive metals only | [Eddy current](#eddy-current-and-eddy-current-array), [ACFM](#acfm-and-magnetic-methods) |
| Internal cracks and hidden corrosion in metal | Phased array or TFM ultrasonics | CT on small parts | Couplant and trained operators needed | [Ultrasonics](#ultrasonic-testing) |
| Porosity, voids and inclusions | Radiography or CT | Phased array ultrasonics | Part size and thickness limit CT | [Radiography and CT](#radiography-and-computed-tomography) |
| Delamination and disbonds in composites | Ultrasonic C-scan | Thermography, shearography | Choose by panel size and access | [Thermography and shearography](#thermography-and-shearography), [4.6](#46-other-spectral-and-thermal-options-swir-nir-uv-thermal) |
| Bores and blind sides | Measuring video borescope | Shaped eddy current probes | Borescopes see surfaces only | [Optical and remote visual](#optical-surface-and-remote-visual-methods) |

### 2.2 Sensor selection at a glance

| If you need... | Consider | Avoid |
|---|---|---|
| Highest sensitivity and resolution per cost | Monochrome | Colour (the Bayer filter reduces sensitivity and effective resolution) |
| Colour judgement | Colour (3 chip or Bayer), calibrated | Uncalibrated consumer cameras |
| Accurate colour measurement with subpixel edges | 3 chip prism camera with co-site aligned sensors and colour corrected lens | Bayer sensors (interpolation artefacts at edges) |
| Colour differences only, monochrome otherwise adequate | Monochrome with coloured light or filter | Colour camera (lower resolution, more bandwidth and processing) |
| Fast web in limited light | TDI or dual line line scan | Single line line scan with very powerful lighting |
| Reflection control | Polarised | Plain monochrome with fixed glare |
| Continuous or very high resolution scanning | Line scan | Area scan with stitching at high speed |
| Chemical or material differences invisible to the eye | Hyperspectral or multispectral | RGB alone |
| Geometry, height or volume | 3D sensors | 2D only for height defects |
| Subsurface features | Thermal, X-ray, ultrasound, eddy current (see [14](#14-non-destructive-testing-ndt-technologies)) | Visible light only |

[↑ Back to contents](#contents)

---

## 3. Decision flowcharts

These flowcharts are first pass guides. Each has a text version underneath for viewers that do not render Mermaid. Always confirm with a feasibility trial.

### 3.1 Which acquisition modality?

```mermaid
%%{init: {"theme": "base", "themeVariables": {"fontFamily": "Arial, Helvetica, sans-serif", "fontSize": "14px", "lineColor": "#9aa3ad", "textColor": "#191919", "primaryColor": "#e8f1fc", "primaryTextColor": "#191919", "primaryBorderColor": "#257de0", "edgeLabelBackground": "#ffffff", "clusterBkg": "#ffffff"}, "flowchart": {"padding": 18, "nodeSpacing": 28, "rankSpacing": 55, "wrappingWidth": 220}}}%%
flowchart LR
  S(["What must be<br/>detected or measured?"]):::q
  S -->|"Colour or<br/>colour difference"| C1["Colour camera<br/>+ calibrated,<br/>stable lighting"]:::ans
  S -->|"Shape, height,<br/>flatness, volume"| C2["Go to 3.2<br/>(3D selection)"]:::ans
  S -->|"Surface defect"| D{"What kind<br/>of surface?"}:::q
  D -->|"Flat and<br/>mirror-like"| D1["Coaxial<br/>(collimated coaxial<br/>for shallow dents)"]:::ans
  D -->|"Shiny, curved<br/>or undulating"| D2["Dome, flat dome or<br/>advanced coaxial<br/>+ polarisation"]:::ans
  D -->|"Shiny with<br/>µm-scale relief"| D3["Shape from shading /<br/>photometric stereo"]:::ans
  D -->|"Transparent part"| D4["Dark field backlight<br/>or edge injected light"]:::ans
  D -->|"Moving web or<br/>very long part"| D5["Line scan<br/>(TDI if light limited)"]:::ans
  D -->|"Otherwise"| D6["Monochrome area scan,<br/>lighting matched<br/>to the defect"]:::ans
  S -->|"Material, moisture,<br/>contamination<br/>not visible in RGB"| C3["Hyperspectral or<br/>multispectral<br/>(VNIR or SWIR)"]:::ans
  S -->|"Stress in transparent<br/>plastic or glass"| C4["Polarised imaging,<br/>backlit, crossed<br/>polarisers"]:::ans
  S -->|"Subsurface defect<br/>or delamination"| C5["Active thermal, or<br/>NDT: go to 14.1"]:::ans
  S -->|"2D silhouette dimension,<br/>tight tolerance"| C6["Monochrome<br/>+ telecentric lens<br/>+ telecentric backlight"]:::ans
  S -->|"Text, code, label"| C7["Area scan, mono<br/>or colour, lighting<br/>for the mark type"]:::ans
  classDef ans fill:#e8f1fc,stroke:#257de0,stroke-width:1.5px,color:#191919
  classDef q fill:#ffffff,stroke:#5f666e,stroke-width:1.5px,color:#191919
  linkStyle default stroke:#9aa3ad,stroke-width:2px
```

<details>
<summary>Text version</summary>

```text
START: What must be detected or measured?
│
├─ Colour or colour difference? ─────────────► Colour camera + calibrated, stable lighting
│
├─ Shape / height / flatness / volume? ──────► Go to 3.2 (3D selection)
│
├─ Surface defect (scratch, stain, hole)?
│   ├─ Flat and mirror-like? ────────────────► Coaxial (collimated coaxial for shallow dents)
│   ├─ Shiny and curved or undulating? ──────► Dome, flat dome or advanced coaxial; polarisation
│   ├─ Shiny with µm-scale relief? ──────────► Shape from shading / photometric stereo
│   ├─ Transparent part? ────────────────────► Dark field backlight or edge injected light
│   ├─ Moving web or very long part? ────────► Line scan (TDI if light limited)
│   └─ Otherwise ────────────────────────────► Monochrome area scan, lighting matched to defect
│
├─ Material type, moisture, contamination
│   (not visible in RGB)? ───────────────────► Hyperspectral / multispectral (VNIR or SWIR)
│
├─ Stress in transparent plastic or glass? ──► Polarised imaging, backlit, crossed polarisers
│
├─ Subsurface defect or delamination? ───────► Thermal (active), or NDT: go to 14.1
│
├─ 2D dimension of silhouette (tight tol.)? ─► Monochrome + telecentric lens + telecentric backlight
│
└─ Text, code, label? ───────────────────────► Area scan mono or colour, lighting for mark type
```

</details>

**Read next.** NDT [14.1](#141-choosing-an-ndt-method) · colour [4.2](#42-colour-cameras) · 3D [3.2](#32-which-depth-or-3d-technology) · surface lighting [5.1](#51-lighting-techniques), [5.2](#52-lighting-choices-by-surface-type) · photometric stereo [4.7.6](#476-photometric-stereo) · line scan [4.4](#44-line-scan-cameras-line-scanners) · hyperspectral [4.5](#45-hyperspectral-imaging-and-multispectral) · polarisation [4.3](#43-polarised-cameras) · thermal and SWIR [4.6](#46-other-spectral-and-thermal-options-swir-nir-uv-thermal) · telecentric gauging [5.5](#55-lens-types), [12.2](#122-dimensional-measurement-and-cmm-style-tasks) · codes and text [8.6](#86-ocr-and-code-reading)

### 3.2 Which depth or 3D technology?

```mermaid
%%{init: {"theme": "base", "themeVariables": {"fontFamily": "Arial, Helvetica, sans-serif", "fontSize": "14px", "lineColor": "#9aa3ad", "textColor": "#191919", "primaryColor": "#e8f1fc", "primaryTextColor": "#191919", "primaryBorderColor": "#257de0", "edgeLabelBackground": "#ffffff", "clusterBkg": "#ffffff"}, "flowchart": {"padding": 18, "nodeSpacing": 28, "rankSpacing": 55, "wrappingWidth": 220}}}%%
flowchart TD
  S(["What field of view<br/>and accuracy<br/>are needed?"]):::q
  S --> M{"Micrometre level,<br/>small field<br/>(under ~50 mm)"}:::q
  M -->|"Surface point<br/>or thickness"| M1["Chromatic confocal<br/>or focus variation"]:::ans
  M -->|"Area"| M2["Fringe projection<br/>(blue light) or<br/>microscopy-based 3D"]:::ans
  S --> T{"Tens of µm to sub mm,<br/>~50 mm to ~1 m"}:::q
  T -->|"Stationary part,<br/>full surface"| T1["Structured light<br/>(fringe projection)"]:::ans
  T -->|"Part moving<br/>on conveyor"| T2["Laser line<br/>triangulation<br/>(profile + motion)"]:::ans
  T -->|"Very glossy<br/>or specular"| T3["Deflectometry,<br/>matte spray or<br/>multi exposure"]:::ans
  S --> L{"Sub mm to mm,<br/>0.5 m to several m"}:::q
  L -->|"Textured,<br/>well lit scene"| L1["Passive stereo"]:::ans
  L -->|"Low texture<br/>or dim"| L2["Active stereo<br/>(IR projector) or<br/>structured light"]:::ans
  L -->|"Frame rate and<br/>compactness"| L3["Time of flight<br/>(lower accuracy)"]:::ans
  S -->|"Fine relief,<br/>scratches, embossing"| R["Photometric<br/>stereo"]:::ans
  S -->|"Large objects,<br/>outdoor, long range"| X["LiDAR or<br/>photogrammetry<br/>with targets"]:::ans
  classDef ans fill:#e8f1fc,stroke:#257de0,stroke-width:1.5px,color:#191919
  classDef q fill:#ffffff,stroke:#5f666e,stroke-width:1.5px,color:#191919
  linkStyle default stroke:#9aa3ad,stroke-width:2px
```

<details>
<summary>Text version</summary>

```text
START: What field of view and accuracy are needed?
│
├─ Micrometre level, small field (< ~50 mm)
│   ├─ Surface point or thickness ───────────► Chromatic confocal / focus variation (specialist)
│   └─ Area ─────────────────────────────────► Fringe projection (blue light) or microscopy-based 3D
│
├─ Tens of micrometres to sub mm, small to medium field (~50 mm to ~1 m)
│   ├─ Stationary part, full surface ────────► Structured light (fringe projection)
│   ├─ Part moving on conveyor ──────────────► Laser line triangulation (profile + motion)
│   └─ Very glossy / specular ───────────────► Deflectometry, or matte spray, or multi exposure
│
├─ Sub mm to mm, medium to large scene (0.5 m to several m)
│   ├─ Textured, well lit scene ─────────────► Passive stereo
│   ├─ Low texture or dim ───────────────────► Active stereo (IR projector) or structured light
│   └─ Need frame rate and compactness ──────► Time of flight (accept lower accuracy)
│
├─ Surface fine relief, scratches, embossing ► Photometric stereo
│
└─ Large objects / outdoor / long range ─────► LiDAR or photogrammetry with targets
```

</details>

**Read next.** Structured light [4.7.1](#471-structured-light-fringe-projection) · laser triangulation [4.7.2](#472-laser-line-triangulation-profilers) · passive stereo [4.7.3](#473-passive-stereo-vision) · active stereo [4.7.4](#474-active-stereo-and-infrared-depth-cameras) · time of flight [4.7.5](#475-time-of-flight-tof) · photometric stereo [4.7.6](#476-photometric-stereo) · deflectometry [4.7.7](#477-deflectometry) · other options [4.7.8](#478-other-3d-options-brief) · side by side comparison [4.7.9](#479-3d-technology-comparison)

### 3.3 Traditional vision, AI or hybrid?

```mermaid
%%{init: {"theme": "base", "themeVariables": {"fontFamily": "Arial, Helvetica, sans-serif", "fontSize": "14px", "lineColor": "#9aa3ad", "textColor": "#191919", "primaryColor": "#e8f1fc", "primaryTextColor": "#191919", "primaryBorderColor": "#257de0", "edgeLabelBackground": "#ffffff", "clusterBkg": "#ffffff"}, "flowchart": {"padding": 18, "nodeSpacing": 28, "rankSpacing": 55, "wrappingWidth": 220}}}%%
flowchart TD
  S{"Is the appearance<br/>well defined and<br/>consistent?"}:::q
  S -->|"Yes, rules<br/>can be written"| T["Traditional vision<br/>(explainable, easy<br/>to validate)"]:::ans
  S -->|"No, high<br/>natural variation"| N{"What data<br/>and outputs?"}:::q
  N -->|"Plenty of labelled<br/>defect images"| N1["Supervised AI<br/>(classification,<br/>detection,<br/>segmentation)"]:::ans
  N -->|"Few or no<br/>defect images"| N2["Unsupervised or<br/>one class anomaly<br/>detection"]:::ans
  N -->|"Measurement<br/>needed too"| N3["Hybrid<br/>(AI finds,<br/>classical measures)"]:::ans
  S -->|"Safety critical or<br/>regulated, in<br/>either case"| Q["Traditional or hybrid<br/>with documented<br/>validation; AI as a<br/>secondary check"]:::ans
  classDef ans fill:#e8f1fc,stroke:#257de0,stroke-width:1.5px,color:#191919
  classDef q fill:#ffffff,stroke:#5f666e,stroke-width:1.5px,color:#191919
  linkStyle default stroke:#9aa3ad,stroke-width:2px
```

<details>
<summary>Text version</summary>

```text
START: Is the defect or object appearance well defined and consistent?
│
├─ YES, rules can be written (edges, blobs, thresholds, geometry)
│   └─► Traditional vision (explainable, easy to validate)
│
├─ NO, high natural variation (texture, wood, fabric, food, castings)
│   ├─ Plenty of labelled defect images? ──► Supervised AI (classification, detection, segmentation)
│   ├─ Few or no defect images? ───────────► Unsupervised / one class anomaly detection
│   └─ Need measurement too? ──────────────► Hybrid (AI finds, classical measures)
│
└─ Safety critical or regulated?
    └─► Prefer traditional or hybrid with documented validation; add AI as secondary check
```

</details>

**Read next.** Traditional vision [7](#7-traditional-machine-vision) · choosing an AI task [8.1](#81-choosing-the-task-type) · anomaly detection [8.7](#87-anomaly-detection-unsupervised-and-semi-supervised) · hybrid approaches [9](#9-traditional-versus-ai-and-hybrid-approaches) · validation [18.2](#182-acceptance-criteria-and-validation) · regulated aerospace work [13.5](#135-quality-standards-certification-and-validation)

[↑ Back to contents](#contents)

---

## 4. Image acquisition technologies

Each technology follows the same template so entries can be compared quickly: what it is, how it works, indicative performance, main applications, strengths, limitations, lighting and optics notes, example use cases, and when to choose or avoid it. Section [4.0](#40-camera-and-sensor-fundamentals) first covers the sensor and camera characteristics that apply to all of them.

### 4.0 Camera and sensor fundamentals

Camera choice rests on three things: sensor performance, camera features, and the interface that moves the images (section [10.3](#103-camera-interfaces-and-standards)).

#### 4.0.1 Sensor technologies

| Topic | What matters for selection |
|---|---|
| **CCD versus CMOS** | CCDs (interline, frame transfer and full frame types) dominated machine vision for image quality. CMOS sensors now match or beat interline CCDs on sensitivity and dynamic range, read out faster and support regions of interest. A major manufacturer announced the end of CCD production in 2015, so CCDs are now a niche for very large, ultra high performance sensors **(2016 figure)**. Choose CMOS for new designs unless there is a specific reason not to |
| **Fill factor and microlenses** | Interline CCD and CMOS pixels devote part of their area to electronics, so only about 20 to 50% may be light sensitive. Microlenses and light guides steer light onto the sensitive area. Frame transfer and full frame CCDs can reach 100% fill factor |
| **Front side versus back side illuminated (BSI)** | BSI sensors put the wiring behind the photodiode. Once limited to rolling shutter and very small pixels, BSI is now common in global shutter machine vision sensors, for example at 2.74 µm pixels. It accepts light at steeper angles and keeps quantum efficiency high, but pixels this small demand a sharp lens and a wide aperture (section [5.4](#54-resolution-and-optics-sizing)) |
| **Full well capacity** | The maximum charge a pixel can hold. It scales roughly with pixel area and sets the upper limit on dynamic range and signal to noise ratio |
| **Pixel defects** | Dead, hot and warm pixels are normal in small numbers and are listed in the sensor blemish specification. Cameras usually replace them with neighbour values. Cosmic rays can create new defects, notably during air transport |
| **Global versus rolling shutter** | Global shutter exposes all pixels at once and is the default for moving parts. Rolling shutter exposes rows in sequence, taking up to one frame period, which skews moving objects. Rolling shutter can be acceptable with a short strobe that fires while all rows are exposing |
| **Interlaced versus progressive** | Interlaced readout is a legacy of analogue TV. Use progressive scan for full vertical resolution and asynchronous triggering |

![Global shutter keeps a moving circle round, rolling shutter skews it, and a long exposure smears it](images/shutter-and-motion-blur.svg)

#### 4.0.2 Noise, sensitivity and dynamic range

- **Temporal noise** changes from frame to frame: photon (shot) noise from the light itself, dark current noise (rises with exposure time and temperature), readout noise (rises with readout speed), and quantisation noise from the A/D converter.
- **Spatial noise** is fixed from frame to frame: dark signal non-uniformity (DSNU, also called fixed pattern noise or FPN) and photo response non-uniformity (PRNU). It is larger in CMOS because each pixel has its own amplifier, but it is constant and can be removed with flat field correction.
- **Sensitivity** depends on quantum efficiency (the fraction of photons converted to electrons, above 60% at peak for good modern sensors) and on dark noise. Raising **gain** makes the image brighter but adds no signal and amplifies noise.
- **Maximum signal to noise ratio** is limited by shot noise: SNRmax ≈ √(full well in electrons). For example, 20,000 e⁻ gives √20,000 ≈ 141, or about 43 dB.
- **Bit depth versus real dynamic range.** 8 bit corresponds to 48 dB, 10 bit to 60 dB and 12 bit to 72 dB. A/D bits beyond the sensor's real SNR only digitise noise.
- **Contrast to noise ratio (CNR) decides visibility.** CNR is the grey level difference between defect and background, divided by the noise. As a rule of thumb, aim for 5 or more. Example: a background of 10,000 e⁻ has shot noise of 100 e⁻, so a defect with 2% contrast (200 e⁻) has a CNR of only 2 in one pixel. Averaged over 3 × 3 pixels it reaches 6. Better lighting contrast helps far more than extra bits or gain.
- **Spectral response.** Silicon sensors respond from about 400 nm to about 1000 nm, peaking between roughly 480 and 560 nm, and are far more sensitive to near infrared than the human eye. What a camera sees can therefore differ markedly from what an inspector sees.

#### 4.0.3 Comparing cameras with EMVA 1288

EMVA 1288 is the standard for measuring and reporting camera and sensor performance under defined conditions (no lens, uniform light of a known wavelength). Release 4.0, in force since June 2021, has two parts: *Linear*, which follows on from release 3.1, and *General*, for cameras with a non-linear response or unknown preprocessing. Compare only data measured to the same release and part. Use its datasheets rather than manufacturers' own sensitivity figures, which are quoted in incompatible units.

| EMVA 1288 parameter | Use it to judge |
|---|---|
| Quantum efficiency, temporal dark noise, absolute sensitivity threshold | Low light performance |
| Saturation capacity, maximum SNR, dynamic range | Performance in bright scenes and fine grey level discrimination |
| Dark current | Long exposures and hot environments |
| DSNU and PRNU, spectrograms | Fixed pattern artefacts, banding |
| Spectral sensitivity | Matching camera, lighting and object reflectance |

The handbook's example shows why the conditions matter. A camera with 57% QE and 10 e⁻ dark noise detects a signal from about 17 photons and wins in poor light, while a camera with a larger well (25,200 e⁻ against 6,900 e⁻) reaches a higher maximum SNR (44 dB against 38 dB) and wins when light is plentiful.

#### 4.0.4 Camera features that affect inspection design

| Feature | What it does | Use it for | Watch out for |
|---|---|---|---|
| External trigger (asynchronous reset) | Starts exposure when the part is in position | Every moving part inspection | Free running cameras give images with the part in the wrong place or missing |
| Edge preselect and pulse width control | Exposure set in the camera, or by the trigger pulse width | Synchronising exposure to strobes | Check which mode the PLC expects |
| Frame delay readout and image memory | Holds the image until requested | Several cameras triggered together and read in turn over one link | Memory size |
| Binning | Combines neighbouring pixels (2×2 gives 4× signal, half resolution in each axis, higher frame rate) | Low light, speed | Not with Bayer colour unless the camera supports it; one bad pixel spoils the binned pixel |
| Partial scan and region of interest (ROI) | Reads only part of the sensor | Raising frame rate. A 1000 × 1000 CMOS camera at 100 fps reading a 200 × 500 ROI approaches 1000 fps | CCD ROI saves transfer time but not sensor readout time |
| Multiple and moving ROIs | Several windows, or a window that follows an object | Multi feature inspection on high resolution sensors, tracking | Camera support varies |
| High dynamic range modes | Multi slope exposure, dual exposure 2 chip cameras, dual line line scan | Scenes with very bright and very dark areas (welds, lamps, mixed finishes) | Can add artefacts; validate measurements |
| Onboard preprocessing (FPGA) | Defect pixel and flat field correction, LUTs, Bayer conversion, thresholding, compression | Reducing host load and bandwidth | Must match training and validation settings |
| Sequencer modes | Stores sets of exposure, gain and ROI and cycles through them on triggers | Multi lighting inspections with one camera | Check feature depth per camera |
| Auto gain, exposure and iris | Adjusts brightness automatically | Outdoor or variable scenes only | Avoid in inspection: settings drift, functions can fight each other, auto exposure causes motion blur, auto iris changes depth of field. P-Iris lenses hold a set position and allow triggering |

#### 4.0.5 Sizing resolution and exposure: worked examples

**Spatial resolution.** A 1 × 1 mm defect can appear anywhere on a 100 × 100 mm part, and the algorithm needs it to cover 3 × 3 pixels. That is 3 pixels per mm, so the camera needs at least 300 × 300 pixels across the part. With a Bayer colour sensor, roughly double the resolution because colour is interpolated from neighbouring pixels.

**Exposure time and motion blur.** Keep motion during exposure below one pixel. A 100 × 100 mm field imaged at 1000 × 1000 pixels gives 0.1 mm per pixel. A part moving at 100 mm/s crosses 1000 pixels per second, so exposure must be 1/1000 s or shorter.

**Frame rate.** At least the part rate: 20 parts per second needs 20 triggered frames per second, plus margin for multiple views or retries.

---

### 4.1 Monochrome cameras

**What it is.** An area scan camera whose sensor records intensity only, with no colour filter array.

**How it works.** Every pixel collects light across the full sensor response (visible plus near infrared for silicon sensors). With no Bayer filter, each pixel carries full spatial information and more light.

**Indicative performance.** Sensor resolution ranges from under 1 MP to well over 100 MP. Global shutter models are common for moving parts. Frame rates run from tens to hundreds of frames per second at moderate resolution, interface permitting (GigE, USB3, CoaXPress, Camera Link).

**Main applications.** Gauging, presence and absence, alignment, surface defect inspection, OCR and code reading, edge based measurement, high speed inspection.

**Strengths**
- Highest sensitivity and sharpness per pixel, no colour interpolation artefacts.
- Lower cost and simpler processing than colour.
- Works well with coloured or filtered lighting to enhance contrast (for example red light on a blue background).
- Easily combined with band pass filters and polarisers.

**Limitations**
- No colour information.
- Not suited where the discriminating feature is colour or hue.

**Lighting and optics.** Use narrow band LEDs and matching band pass filters to suppress ambient light. Pair with telecentric lenses for gauging.

**Example use cases**
- Backlit gauging of machined shafts and turned parts.
- Dark field inspection of scratches on polished metal.
- Reading laser etched serial numbers on aluminium.
- Alignment of PCBs before assembly.

**Choose when** colour is not needed, sensitivity and sharpness matter, and measurements must be repeatable. **Avoid when** colour is the defect signature.

**Cost and complexity.** Low to medium. Mature technology.

---

### 4.2 Colour cameras

**What it is.** An area scan camera that records colour, usually through a Bayer colour filter array (single chip) or with a prism splitting light onto three sensors (3 chip).

**How it works.** In a Bayer sensor each pixel records one colour channel and the full colour image is reconstructed by demosaicing. Prism based 3 chip cameras record all channels at full resolution per pixel, giving better colour accuracy.

**Indicative performance.** Same resolution classes as monochrome. Effective spatial resolution and sensitivity are lower than monochrome because of the filter array. Colour accuracy depends on calibration and lighting stability.

**Main applications.** Colour grading and sorting, print and label inspection, food quality, textile colour consistency, electronics (multi colour LED or dome lighting), assembly verification by colour.

**Strengths**
- Captures information that monochrome cannot (hue, saturation, colour coded parts).
- Enables measurement of colour difference (ΔE in CIE L\*a\*b\*) when calibrated.
- Natural for presentation to human operators.

**Limitations**
- Lower sensitivity and effective resolution than monochrome.
- Accuracy depends on illumination spectrum, white balance and calibration. An uncalibrated camera is not a spectrophotometer.
- Susceptible to metamerism (colours that match under one illuminant but differ under another).
- Demosaicing can create colour fringes on fine edges.

**Lighting and optics.** Use stable, broadband, high colour rendering lighting (for example a defined illuminant such as D65), flat field correction, and a colour reference chart for periodic calibration. Avoid lighting that flickers or drifts with temperature.

**Example use cases**
- Verifying wire colour order in harnesses.
- Detecting colour drift in printed packaging.
- Grading fruit ripeness.
- Checking paint or coating colour consistency against a master.

**Choose when** the defect or decision depends on colour. **Avoid when** colour is irrelevant (use monochrome for better resolution and cost).

**Cost and complexity.** Low to medium, rising with colour calibration requirements.

**Do you really need colour?** Many algorithms work on contrast alone, and a colour camera costs spatial resolution, bandwidth and processing. Where only a colour *difference* matters, a monochrome camera with coloured lighting or a colour filter is often more stable. Use colour cameras when colours must be measured or many colours distinguished.

![Pixel layouts of monochrome, Bayer colour, 3 chip prism and polarised sensors](images/sensor-pixel-layouts.svg)

**Colour camera architectures**

| Type | How it works | Strengths | Limitations | Best for |
|---|---|---|---|---|
| Single chip Bayer | Red, green and blue filters over individual pixels (twice as many green), full colour interpolated | Low cost, same electronics as monochrome | Lower effective resolution, colour fringes at sharp edges and sensor borders, needs about 2× pixels for the same detail | General colour inspection and sorting |
| Complementary filter (CYGM) | Cyan, yellow, green and magenta filters | Better low light sensitivity | Less accurate colour | Mainly CCTV |
| 3 chip prism | Prism splits light onto separate red, green and blue sensors | Full resolution per colour, best colour fidelity; co-site aligned sensors support subpixel measurement | Larger, dearer, needs colour corrected lenses designed for the prism | Accurate colour measurement, print, colour metrology |
| Multilayer sensor | Three stacked photodiodes per pixel | Full colour at every pixel | Immature: crosstalk, colour balance varies with intensity | Rarely used in industry |
| Dual sensor prism (for example RGB plus NIR) | Dichroic prism sends visible light to a colour sensor and NIR to a monochrome sensor, co-site aligned | Two registered spectral channels in one camera, no external beam splitter | Cost, fewer models | Seeing surface colour and subsurface or NIR features together (bruises, security print, sorting) |

**Bayer conversion location.** Converting in the camera triples the data rate (less with YUV 4:2:2). Sending raw Bayer data saves bandwidth and lets you choose the interpolation, which can then run on a frame grabber FPGA to spare the host CPU.

---

### 4.3 Polarised cameras

**What it is.** A camera whose sensor has a micro polariser array on each pixel group, typically four orientations (0°, 45°, 90°, 135°), capturing polarisation state in a single exposure.

**How it works.** Light reflected from surfaces becomes partially polarised depending on surface angle and material. By comparing the four orientations per pixel group, the camera computes the Stokes parameters, the degree of linear polarisation (DoLP) and the angle of linear polarisation (AoLP), and can synthesise images with glare removed.

![Four polariser angles sampled per pixel group and the fitted curve giving angle and degree of linear polarisation](images/polarisation-principle.svg)

**Indicative performance.** Typical on chip polarised sensors sit in the single digit to low double digit megapixel range. Each polarisation super pixel uses four pixels, so spatial resolution of the derived DoLP or AoLP maps is lower than the raw sensor resolution unless interpolation is applied. `[CONFIRM]` current available sensor sizes and frame rates before quoting.

**Main applications**
- Glare and reflection suppression on shiny metal, plastic and glass.
- Stress and birefringence visualisation in transparent plastics and glass.
- Detecting scratches, contamination or coatings on transparent or glossy surfaces.
- Surface orientation cues and shape from polarisation.
- Through windscreen or through film imaging.
- Carbon fibre and composite surface orientation cues.

**Strengths**
- Single shot polarisation capture with no moving parts.
- Reveals features invisible in standard intensity images.
- Robust to glare without changing the lighting setup.

**Limitations**
- Lower effective spatial resolution than the raw sensor suggests.
- Polarisation signal depends on illumination geometry, so lighting design still matters.
- Fewer sensor choices than standard monochrome, and typically higher cost.
- Less benefit on diffuse, non reflective surfaces.

**Lighting and optics.** Often used with polarised illumination (crossed or parallel to the analyser) or unpolarised diffuse light. Lens polarisation effects (stress birefringence in plastic lens elements) can matter. A traditional alternative is a monochrome camera with a rotatable linear polariser, which captures one orientation at a time.

**Filter based polarisation (no polarised camera).** Specular reflection from flat surfaces is largely polarised, so a linear polariser in front of the light and a second one (the analyser) in a rotating mount on the lens can suppress glare. Rotate the analyser until the glare disappears. Each polariser removes a large share of the light, so plan for brighter or overdriven illumination through a lighting controller. Circular polarisers combined with a quarter wave plate are an alternative. Typical gains are readable OCR through glare and visible sealant beads on shiny housings.

**Further applications reported for polarisation cameras:** stress in clear glass, checking the weave of carbon fibre, telling paper from plastic, and finding foreign bodies in tissue.

**Example use cases**
- Imaging through glare on blister packs and shrink wrapped products.
- Detecting residual stress in injection moulded transparent parts.
- Finding scratches on glossy painted panels.
- Inspecting carbon fibre ply orientation and surface wrinkles.

**Choose when** reflection control or birefringence is the problem and moving parts or time constraints rule out multi image capture. **Avoid when** a simple cross polarised filter pair and mono camera suffice, or the surface is matte.

**Cost and complexity.** Medium. Emerging but increasingly mature.

---

### 4.4 Line scan cameras (line scanners)

**What it is.** A camera with one (or a few) rows of pixels that builds an image line by line as the object or camera moves.

**How it works.** The part moves past the sensor, typically triggered by an encoder so each line has a precise spatial position. Lines are assembled into a 2D image of arbitrary length. Variants include multi line (TDI) sensors that integrate light over several lines for higher sensitivity at high speed, and tri linear colour line scan.

![Area scan captures a 2D frame per trigger; line scan builds the image line by line from encoder pulses](images/area-scan-vs-line-scan.svg)

**Indicative performance.** Line widths range from about 512 pixels to well over 16,000 pixels. Line rates run from kilohertz into the hundreds of kilohertz, and 16K TDI cameras reaching 1 MHz were announced in 2024. `[CONFIRM]` against datasheets for the specific sensor.

**Main applications:** web inspection (paper, film, foil, nonwovens, textiles, steel strip), printed material, glass panels, solar cells, battery electrode sheets, flat panel inspection, sorting on conveyors, wafer and PCB scanning, rotating cylindrical parts (unwrapped).

**Strengths**
- Very high resolution across wide webs and long objects with uniform geometry.
- No stitching seams when well synchronised.
- Matches continuous motion naturally and supports very high throughput.
- Uniform illumination is easier, since only a thin line needs lighting.

**Limitations**
- Requires relative motion and accurate encoder synchronisation. Speed variation distorts the image aspect ratio.
- Needs high intensity line lighting because exposure time per line is very short.
- Alignment of camera, line light and motion axis is critical.
- Not suited to static scenes (unless the camera or part is scanned).

**Lighting and optics.** Use line lights (bright field, dark field, transmitted or combined). Match the lens image circle to the long sensor. Telecentric line scan lenses for gauging of wide parts.

**Example use cases**
- Detecting holes, streaks and contamination on film or paper webs.
- Inspecting weave faults and stains on fabric rolls.
- Scanning glass sheets for scratches, bubbles and inclusions.
- Surface inspection of battery electrode coatings.
- Unwrapping labels or print on cylindrical bottles and cans.

**Choose when** inspecting continuous, wide or long material at speed. **Avoid when** the part is stationary and small, or motion cannot be controlled.

**Cost and complexity.** Medium to high (camera, line light, encoder, high speed interface).

**Why line scan.** Line sensors offer 16K pixels across. The largest global shutter area sensors have now passed 10K across (about 105 MP), so the resolution gap has narrowed, but the area camera, its lens and its data link cost far more, and long parts still need stitching. On a conveyor the image height simply follows the part length, and lighting one line is far easier than lighting a large area. Rotating a cylinder under a line camera gives an undistorted "unwrapped" image of the whole surface in one pass.

**Design rules**

- **Synchronise to motion.** Drive each line from an encoder (line drive or EXSYNC signal) so lines are spaced evenly on the object even if speed varies. Without it, a circle images as a distorted shape. The encoder rate must not exceed the camera's maximum line rate.
- **Fix the exposure.** Without exposure control, each line integrates for the time between triggers, so brightness changes with speed. Set exposure to the shortest line period at maximum speed.
- **Aim for square pixels** (equal resolution along and across the web), which simplifies measurement and display.
- **Lenses.** Sensors up to about 1K pixels usually suit C-mount lenses. From about 2K pixels, use large format lenses (F-mount, M42, M58 or M72) with an image circle that covers the sensor. Vignetting gives a non-linear response along the line, so check it.
- **Flat field correction (FFC).** PRNU and uneven lighting show up as vertical stripes. Per pixel gain and offset correction in the camera or frame grabber removes them.
- **Binning.** Horizontal binning raises sensitivity at the cost of resolution. Some CMOS line sensors can also bin two successive lines.

**Worked example.** A 370 mm wide web moves at 3 m/s and must be resolved to 0.2 mm. Pixels needed = 370 ÷ 0.2 = 1,850, so choose a 2,048 pixel camera, giving 370 ÷ 2,048 ≈ 0.18 mm per pixel. For square pixels the line rate is speed ÷ pixel size = 3,000 mm/s ÷ 0.18 mm ≈ 16.7 kHz, so the camera must run at 16.7 kHz or faster.

**Line scan variants**

| Variant | How it works | Strengths | Limitations | Use for |
|---|---|---|---|---|
| Single line monochrome | One row of pixels | Simple, low cost | Needs a lot of light at high line rates | General web and conveyor inspection |
| Dual line monochrome | Two lines read separately, each with exposure control | Up to about 2× sensitivity, tolerates start/stop and speed change, bidirectional; can bin to a "tall pixel" or double the line rate | Less gain than TDI | Light limited lines where speed varies |
| **TDI (time delay and integration)** | Charge is shifted along many stages in step with the object (up to 256 stages **(2016 figure)**) | Up to stage count × sensitivity, so far less light at high line rates | Object speed must match within about 2 to 4%, total misalignment under one pixel, intolerant of speed changes during run-up; classic TDI has no exposure control (newer CMOS TDI sensors add it) | Very fast webs, wafers, flat panels, low light |
| Colour, 3 chip prism | Prism with three line sensors | R, G and B coincident, so works on 3D objects | Cost, size | Colour inspection of non flat parts |
| Colour, tri-linear | Three filtered lines a few pixels apart, re-aligned in software | Good sensitivity, lower cost | Only for flat objects; vibration and web flutter cause colour errors (closer line spacing helps) | Print and flat web colour |
| Colour, dual line | Two lines with colour filter patterns, third colour interpolated | Cost effective; one variant gives full resolution in green | Interpolation | Cost sensitive colour web |
| Quad linear | RGB lines plus a fourth line passing NIR (or visible) | Colour plus NIR in one pass | Niche | Security print, banknotes, documents |
| **Contact image sensor (CIS)** | Sensor as long as the object, with a 1:1 graded index rod lens array and often built-in lighting | Telecentric, low distortion, very compact, no lens set-up | Very short working distance, flat objects only | Flat sheets, print, documents, glass, where space is tight |

---

### 4.5 Hyperspectral imaging (and multispectral)

**What it is.** Imaging that captures many narrow, contiguous spectral bands per pixel, forming a data cube (x, y, wavelength). Multispectral imaging captures a smaller number of selected bands.

**How it works.** The most common industrial design is the **push broom** (line scan spectrograph): a slit selects one spatial line, a dispersive element spreads it into a spectrum on a 2D sensor, and motion builds the second spatial axis. Other designs include snapshot mosaic sensors, filter wheel or tunable filter systems, and Fourier transform instruments. Typical spectral ranges are VNIR (about 400 to 1000 nm, silicon sensors), SWIR (about 900 to 1700 nm, InGaAs, extending to about 2500 nm with other detectors) and, less commonly, thermal infrared.

![Push broom scan, the data cube of narrow band images, and two polymers separated by their infrared spectra](images/hyperspectral-cube.svg)

**Indicative performance.** Spectral resolution from a few nanometres to about 10 nm or more. Spatial resolution is typically lower than a standard monochrome camera. Data volumes are large. `[CONFIRM]` real time capability with the chosen processing hardware.

**Main applications:** material identification and sorting (plastics, recycling, minerals), food quality (moisture, sugar, fat, foreign material, contamination), pharmaceutical and tablet verification, coating thickness and uniformity indicators, agriculture and produce grading, textile fibre identification, paper and wood quality, composite and resin cure state indications `[CONFIRM]`.

**Strengths**
- Detects chemical and material differences invisible to RGB cameras.
- Can separate visually identical materials (for example different polymers).
- Rich data supports classification with PCA, PLS discriminant analysis or deep networks.

**Limitations**
- High cost, data volume and processing demand.
- Requires strong, stable broadband illumination and careful radiometric calibration (white and dark reference).
- Lower spatial resolution and speed than simple cameras.
- Models are sensitive to sample presentation, temperature, moisture and surface geometry, so calibration transfer between lines or products is hard.
- Carbon fibre and very dark surfaces return little signal.
- Plastics coloured with carbon black absorb almost all VNIR and SWIR light, so standard sorting systems cannot identify them. MWIR hyperspectral imaging is the usual alternative.
- VNIR alone separates few clear polymers. Their useful absorption bands lie mainly in the SWIR, above about 1100 nm.

**Lighting and optics.** Broadband halogen or specialised LED sources, with even illumination across the line. SWIR requires lenses and optics rated for the band. Avoid specular glare by using diffuse or dome geometry.

**Example use cases**
- Separating PET, PP, PE and PVC in plastics recycling.
- Detecting foreign material (plastic, stone, wood) among nuts or vegetables.
- Estimating moisture or sugar content in produce.
- Verifying correct pharmaceutical blister contents.
- Distinguishing natural from synthetic fibres.

**Choose when** the question is about material or composition rather than shape. **Avoid when** normal colour or monochrome imaging with the right filter would work. A multispectral system with three to ten well chosen bands is often cheaper and faster than full hyperspectral once the discriminating bands are known.

**Cost and complexity.** High. Specialist expertise required. Packaged "application focused" hyperspectral systems, which combine the camera, lighting and classification software, reduce the integration risk for common sorting tasks.

---

### 4.6 Other spectral and thermal options (SWIR, NIR, UV, thermal)

| Technology | Wavelength | What it reveals | Typical applications | Notes |
|---|---|---|---|---|
| NIR imaging with silicon | about 700 to 1000 nm | Penetration of some dyes and plastics, contrast between materials | Print and ink checks, bruise detection, seeing through some dark plastics | Cheap, works with standard cameras plus filters |
| SWIR (InGaAs) | about 900 to 1700 nm (newer sensors about 400 to 1700 nm) | Moisture, silicon transparency, some plastics | Moisture in food and paper, solar cell and wafer inspection, sorting | Higher cost, needs SWIR optics. Newer sensors combine visible and SWIR in one device, with up to about 5 MP and 3.45 µm pixels |
| UV imaging and UV fluorescence | about 250 to 400 nm excitation | Surface contamination, adhesive and oil residues, coatings, security marks | Adhesive bead presence, glue and sealant checks, label inspection | Safety shielding required, UV rated lenses |
| Thermal LWIR (microbolometer) | about 8 to 14 µm | Surface temperature | Process monitoring, electronics hot spots, weld monitoring | Glass is opaque in LWIR |
| Active thermography | LWIR plus heating (flash or lock in) | Subsurface delaminations and voids | Composite panels, bonded joints, coatings | Complementary to ultrasound and X-ray |
| MWIR thermal (MCT or InSb) | about 3 to 8 µm; most cameras use 3 to 5 µm, where air is transparent | Emitted and reflected heat, hot processes | High temperature process monitoring, gas and specialist thermography | Cooled detectors, high cost |
| X-ray (via scintillator and camera) | Below 10 nm | Internal structure, density | Foreign bodies, voids, assembly checks inside packages | A phosphor or scintillator converts X-rays to visible light for the camera; radiation safety applies |

![Spectral bands from UV to LWIR on a log wavelength scale, with what each reveals and the detector that covers it](images/spectral-bands.svg)

**Infrared band definitions.** Usage varies between sources. The handbook gives NIR about 750 to 1400 nm, SWIR about 1.4 to 3 µm, MWIR about 3 to 8 µm, LWIR about 8 to 15 µm and far infrared beyond 15 µm. In machine vision, "SWIR camera" usually means an InGaAs camera covering about 900 to 1700 nm. State the actual wavelength range in specifications to avoid confusion.

**Detector and optics notes**

| Band | Detector | Cooling | Optics | Practical notes |
|---|---|---|---|---|
| UV | Silicon with UV transmissive cover (quartz or removed glass), or a fluorescent "lumogen" coating that converts UV to visible | Not usually | Quartz or calcium fluoride (CaF₂) lenses, visible cut and UV pass filters | Visible light resolves features down to about 0.5 µm; UV allows finer detail. Coating thickness is critical in lumogen sensors |
| VNIR to about 1000 nm | Silicon (CCD or CMOS), NIR enhanced variants | No | Standard glass; NIR corrected lenses stay sharp in visible and NIR | Silicon sensitivity falls steeply above about 1000 nm |
| SWIR | InGaAs, high QE from about 900 to 1700 nm | Uncooled up to about 1.7 µm; thermoelectric cooling lowers noise | Standard glass with SWIR coatings | Water absorbs strongly and silicon is transparent, so SWIR shows moisture and sees through wafers. Cameras usually include background and defect pixel correction |
| MWIR | MCT (HgCdTe) or InSb | Cooled, to keep dark current from saturating the signal | Silicon, germanium, sapphire or CaF₂. Ordinary glass absorbs strongly beyond about 3 to 4 µm | Used for hotter objects and specialist thermography |
| LWIR | Microbolometer (vanadium oxide or amorphous silicon) measuring a resistance change | Uncooled | Germanium, zinc selenide or chalcogenide glass, which are costly and mostly fixed focal length. Sapphire is opaque in this band | Needs no illumination. Resolutions were typically 320 × 240 or 640 × 480, with megapixel sensors emerging **(2016 figure)**. Glass is opaque |

**Thermography is not just a thermal picture.** Temperature readings depend on the object's emissivity, reflectivity and IR transmission, and the camera must be calibrated against a black body source. Without this, use thermal images for relative comparisons only.

**Cheap NIR tricks with standard cameras**

- **Flatten colour differences.** Under NIR illumination many coloured inks and plastics look similarly bright on a monochrome camera, so black print on multi coloured items stands out clearly.
- **See through coloured print** to the surface underneath.
- **Reject ambient light.** Indoor lighting contains little IR, so NIR lighting with a daylight cut filter gives stable images while visible light levels change. This does **not** work in sunlight, which is rich in IR.

---

### 4.7 Depth cameras and 3D sensing

3D sensing converts a scene into height or depth data (depth map, point cloud or mesh). The correct technology depends on field of view, required accuracy, speed, surface finish and cost.

![Side views of structured light, laser triangulation, stereo, time of flight, photometric stereo and deflectometry](images/3d-principles.svg)

#### 4.7.1 Structured light (fringe projection)

**How it works.** A projector casts known patterns (stripes, phase shifted fringes, Gray codes) onto the object. One or more cameras observe the pattern deformation, and triangulation yields 3D coordinates for each pixel.

**Indicative performance.** Accuracy from a few micrometres to a fraction of a millimetre depending on field of view and system design. Capture times from tens of milliseconds to a few seconds for multi pattern sequences. Blue light projectors improve robustness against ambient light and shiny surfaces. `[CONFIRM]` per vendor.

**Applications:** dimensional inspection against CAD, reverse engineering, flatness and warpage, weld and seam geometry, bin picking, large part scanning with stitching, CMM style optical measurement.

**Strengths:** dense data, high accuracy, short capture time for stationary parts, good for complex free form surfaces.

**Limitations:** sensitive to specular, transparent, very dark or translucent surfaces (matte spray or multi exposure may be needed), occlusions and shadowing, motion during capture, and ambient light for non blue systems.

**Phase shifting fringe projection, in more detail.** At least three sinusoidal stripe patterns are projected in quick succession, typically at about 30° to the surface, with the camera looking straight down. Comparing the patterns gives the exact stripe position ("phase") at every pixel, which can improve height resolution by up to two orders of magnitude over simple stripe edges. Height resolution typically exceeds the camera's lateral resolution by a factor of ten or more. Digital micromirror (DLP) projectors give stable, durable pattern generation with low thermal drift.

- **Scalable field.** The same principle works from below 1 mm to more than 1 m across, with resolution scaling accordingly. On very small fields, monochrome blue LED projection gives the best results.
- **Speed versus accuracy.** More patterns give higher accuracy but take longer. Typical capture times run from several seconds down to a fraction of a second, and specialist systems exceed 30 frames per second. The part must stay still during the sequence.
- **Shadows.** Systems with two cameras, one each side of the projector, reduce shadowed areas and tolerate light noise better.
- **Example.** The handbook reports measuring combustion chamber volume about ten times more accurately than gas or liquid volume gauging, using a 100 × 100 mm field.
- **Typical in-line uses:** form deviation, completeness, part position and volume.

**Choose when** you need dense, accurate full surface geometry on a stationary part. **Avoid when** the part moves fast or is highly reflective without mitigation.

#### 4.7.2 Laser line triangulation (profilers)

**How it works.** A laser line is projected and imaged at an angle. Each frame returns one height profile. Motion of the part or sensor builds a 3D surface.

**Indicative performance.** Profile rates from hundreds of hertz to tens of kilohertz. Z repeatability can reach the micrometre scale on suitable surfaces over a limited range. `[CONFIRM]`.

**Applications:** inline height and thickness inspection, weld seam inspection, solder and adhesive bead volume, tyre and rubber profiles, battery electrode and coating thickness, gap and flush measurement, composite tape and fibre placement gap and overlap checks.

**Strengths:** robust, fast, well proven in industry, works inline on conveyors, various laser wavelengths (blue for hot or shiny metal, red for general use).

**Limitations:** needs relative motion, shadowing and occlusion, laser speckle, sensitive to surface reflectance and translucent materials (subsurface scatter).

**Geometry and height resolution.** A common layout places the laser directly above the surface with the camera at about 30° to it. Height resolution ΔZ follows from the lateral pixel size ΔX on the object and the triangulation angle α:

| Layout | Approximate height resolution |
|---|---|
| Laser perpendicular to surface, camera at angle α | ΔZ ≈ ΔX ÷ sin(α) |
| Camera perpendicular to surface, laser at angle α | ΔZ ≈ ΔX ÷ tan(α) |
| Both inclined, on opposite sides (camera at α, laser at β) | ΔZ ≈ ΔX × cos(β) ÷ sin(α + β) |

Angles are measured from the surface normal, and ΔX is the pixel size measured square to the camera axis. At 30° the first layout gives ΔZ ≈ 2.0 × ΔX and the second 1.7 × ΔX. These are single pixel values: subpixel detection of the line centre typically improves them several times.

A larger angle improves height resolution but returns less light to the camera and creates more occlusion. A smaller angle gives brighter, more stable profiles. Averaging over an area can improve effective height resolution substantially.

**Laser line quality matters as much as the camera**

| Line optic | Intensity along the line | Use |
|---|---|---|
| Cylindrical lens | Gaussian, ends fade | Avoid for measurement |
| Raster lens | Fairly even ("pseudo Gaussian") | Close range; the dot structure becomes visible at longer distances |
| Powell lens | Most uniform; fan angles from about 10° to 90° | Measurement, longer distances |

- **Line width.** Narrow lines give the best accuracy. Laser lines below 50 µm are routine and about 10 µm is possible, against a practical minimum of about 50 µm for projected LED lines. Scattering surfaces widen the line seen by the camera.
- **Depth of field** of a laser line is the range over which its width grows by no more than √2. Narrow lines have short depth of field, so trade width against working range.
- **Speckle** from coherent light on rough surfaces roughens the line edges. It can be reduced but not eliminated.
- **Straightness and pointing.** Cheap lasers can produce curved or S-shaped lines, and diode "squint" can tilt the beam. Adjusted lasers hold beam variation to about 0.5 mrad or less, against about 3 mrad uncorrected.
- **Stable output and life.** Quality lasers regulate output with an internal photodiode and warn at end of life. Diode life falls by about half for every 10 °C rise in operating temperature, so use temperature shut-off (around 45 °C) or active cooling in hot locations.
- **Filters.** A narrow band pass filter matched to the laser wavelength removes ambient light.
- **Patterns.** Diffractive optical elements (DOEs) generate dots, crosses, circles, grids and multiple lines.

**Structured LED light as an alternative to lasers.** An LED, a pattern mask and a projection lens give speckle free lines, crosses or spots, in any colour including white, UV and IR. LED sources usually fall into lower safety classes than lasers, which simplifies guarding, and custom masks are cheap. Lasers remain necessary where very thin lines are needed for precise triangulation.

**Smart 3D sensors.** Pre-calibrated laser profile sensors and blue LED snapshot sensors combine optics, lighting and processing, deliver calibrated profiles or point clouds, and include measurement tools and PLC protocols. They reduce integration effort considerably for standard height, gap and volume tasks.

**Choose when** parts move on a conveyor and you need height or profile data at speed.

#### 4.7.3 Passive stereo vision

**How it works.** Two (or more) calibrated cameras view the scene from different positions. Matching features between images gives disparity, and depth follows from triangulation.

**Depth error relationship.** For a rectified pair, depth error grows approximately with the **square of distance** and shrinks with focal length (in pixels) and baseline:

`ΔZ ≈ (Z² / (f × B)) × Δd`

where Z is distance, f is focal length in pixels, B is baseline and Δd is the disparity error in pixels. Doubling the working distance roughly quadruples depth error, which is why stereo suits mid range tasks and why baseline is a key design parameter.

![Charts of height resolution against triangulation angle, and stereo depth error against distance for two baselines](images/3d-geometry-charts.svg)

**Indicative performance.** Depends strongly on baseline, resolution and scene texture. Millimetre level accuracy is feasible at close to mid range with good calibration and texture.

**Applications:** large scene reconstruction, robot navigation, volume estimation, outdoor and sunlit scenes, markerless metrology with texture, tracking of objects in 3D.

**Strengths:** works in sunlight and outdoors, scalable range with baseline, inexpensive hardware, high resolution possible.

**Limitations:** fails on low texture or repetitive surfaces, needs careful calibration and rigid mounting, matching errors at occlusions and thin structures, computational cost for dense matching.

**Choose when** the scene has texture and ambient light is plentiful. **Avoid when** surfaces are featureless (add projected texture or use active methods).

#### 4.7.4 Active stereo and infrared depth cameras

**How it works.** An infrared projector casts a speckle or random dot pattern that adds texture for stereo matching, usually with IR sensitive cameras. Some units combine this with an RGB camera.

**Indicative performance.** Typical accuracy from sub millimetre to several millimetres over ranges of about 0.2 to a few metres, depending on model.

**Applications:** bin picking, depalletising, robot guidance, volume and dimensioning (parcel, pallet), people and object tracking, gesture and safety zones, logistics.

**Strengths:** works on low texture surfaces, compact, affordable, fast.

**Limitations:** sunlight can wash out the IR pattern, reduced accuracy on shiny and dark objects, edge noise, lower accuracy than industrial structured light.

**Positioning.** Stereo with random pattern projection sits between fringe projection and ToF for accuracy, at low cost, and is increasingly used for robotics and bin picking. A single camera with a known projected random pattern is a cheaper, less accurate variant of the same idea.

#### 4.7.5 Time of flight (ToF)

**How it works.** The camera emits modulated or pulsed light and measures the return phase shift (indirect ToF) or time (direct ToF) per pixel to compute depth.

**Indicative performance.** Typically millimetre to centimetre accuracy, lower spatial resolution, high frame rates. Limited by multipath interference and ambient light.

**Applications:** palletising, collision avoidance, presence and occupancy, coarse dimensioning, mobile robots, gesture.

**Strengths:** compact, simple integration, fast, single viewpoint with no baseline shadowing.

**Limitations:** lower accuracy than triangulation, multipath errors in corners and shiny scenes, flying pixels at edges, temperature drift, not suited to fine metrology.

**Handbook context (2016 figure).** ToF cameras were mostly below VGA resolution, with the first megapixel models appearing, and repeatability in the centimetre range over about a metre. That suits 3D object detection, such as robotic loading and unloading of boxes on pallets, rather than measurement. Check how far current models have moved on.

#### 4.7.6 Photometric stereo

**How it works.** The part is imaged several times with light coming from different directions. Changes in shading reveal surface normals, which can be integrated into a height map.

**Applications:** fine surface relief, scratches, dents, embossing, engraved characters, leather, wood grain, casting surfaces, coin and stamp inspection.

**Strengths:** reveals very subtle topography, uses simple cameras and LED arrays, works on small features not resolved by triangulation.

**Limitations:** needs a static part during several captures, assumes mostly diffuse reflectance, absolute height accuracy is weaker than triangulation.

**Shape from shading for shiny metal.** A packaged variant uses a dome with independently switched directional segments plus diffuse light. Four directional images are combined into **x slope, y slope, curvature (topography) and texture** images. Ordinary 2D tools then inspect these synthetic images.

- **Solves:** surface inspection of turned, milled, ground, punched, stamped, burnished, polished and galvanised metal, and black plastics, where shiny and dark areas sit side by side and the plain image changes with part position and batch.
- **Detects:** defects only a few micrometres deep, separated from brightness variation (texture image) and, in hybrid versions, gloss level.
- **Speed and size:** vendor data quote fields of view up to about 200 mm and throughput up to about 200 parts per minute **(2016 figure)** `[CONFIRM]`.
- **Positioning:** closes the gap between fast 2D imaging and slower optical 3D measurement for 100% surface inspection.

#### 4.7.7 Deflectometry

**How it works.** A known pattern is displayed (screen or projector) and its reflection from a specular surface is observed. Distortions in the reflected pattern reveal slope and shape errors.

**Applications:** high gloss painted panels (automotive), glass, mirrors, polished metal, optical components.

**Strengths:** very sensitive to small surface slope errors, defeats gloss problems that defeat structured light.

**Limitations:** needs specular surfaces, careful geometry and calibration, usually stationary or slow capture.

#### 4.7.8 Other 3D options (brief)

- **Chromatic confocal and focus variation sensors:** very high resolution point or small area height measurement, suitable for roughness, step height and transparent layer thickness.
- **LiDAR:** long range, large scene, mapping and navigation, lower precision for small part metrology.
- **Photogrammetry with coded targets:** large structure metrology (aerospace, wind blades), flexible, depends on targets and calibration.
- **Depth from focus and light field:** niche microscope and macro use. Light field cameras put a microlens array over groups of 4 to 16 pixels so each "super pixel" records several focal planes, giving a much deeper depth of field and the option to choose focus after capture, at the cost of resolution.
- **Liquid (electrically tunable) lenses:** not a 3D sensor in themselves, but they refocus in about 1.4 to 15 ms and can sweep focus for depth from focus or for parts at varying heights (see section [5.5](#55-lens-types)).

#### 4.7.9 3D technology comparison

| Technology | Accuracy class | Range | Speed | Moving parts | Shiny | Dark | Transparent | Cost | Maturity |
|---|---|---|---|---|---|---|---|---|---|
| Structured light | High | Small to medium | Fast capture | Poor | Needs care | OK | Poor | Medium to high | High |
| Laser line triangulation | High | Small to medium | Very fast | Excellent (inline) | Needs care (blue laser helps) | OK | Poor | Medium | High |
| Passive stereo | Medium | Medium to large | Medium | OK | Poor | Fair | Poor | Low to medium | High |
| Active stereo (IR) | Medium | Short to medium | Fast | OK | Fair | Fair | Poor | Low | High |
| ToF | Low to medium | Short to long | Very fast | Excellent | Fair | OK | Poor | Low to medium | High |
| Photometric stereo | High for relief | Small | Medium | Poor | Needs care | OK | Poor | Low to medium | Medium |
| Deflectometry | Very high for slope | Small to medium | Medium | Poor | Excellent | n/a | Fair | Medium to high | Medium |
| Chromatic confocal | Very high | Very short | Point or line | Limited | Good | OK | Good | High | High |

![Indicative accuracy and working range of 3D sensing technologies on log scales](images/3d-technology-map.svg)

---
### 4.8 Specialist cameras

| Camera type | What it offers | Typical uses | Watch out for |
|---|---|---|---|
| **High speed cameras** | More than 1,000 fps at megapixel resolution **(2016 figure)**, usually recording to internal memory and transferring afterwards | Diagnosing fast machine faults, crash and impact testing, process studies | Needs very powerful lighting; recording length limited by memory |
| **Ultra high resolution** | Global shutter area sensors of about 105 MP at up to 100 frames per second, and line sensors up to 16K; pixel shift sensors move by a fraction of a pixel between shots to reach higher counts | Flat panel, wafer, large part and document inspection | Static part for pixel shift; the lens must resolve the pixels, and data rates reach about 10 GB/s |
| **Low light and low noise** | Cooled sensors (Peltier) and electron multiplying CCDs (EMCCD) | Fluorescence, very short exposures, dim processes | Cost; cooling |
| **Remote head and micro head** | Tiny sensor head on a cable, electronics in a separate unit (or fully integrated in very small heads) | Bores, cavities, tight machine spaces, endoscopy | Cable length and robustness |
| **Smart cameras and smart sensors** | Sensor, processor and I/O (smart sensors also include optics and lighting) in one unit | Single station inspections, see section [10.1](#101-types-of-vision-system) | Limited processing for complex tasks |
| **Dual sensor and multispectral prism cameras** | Two or more registered sensors behind a dichroic prism (for example RGB plus NIR, or two exposures for HDR) | Combined colour and NIR inspection, HDR | Niche, cost |
| **Polarisation and light field cameras** | See [4.3](#43-polarised-cameras) and [4.7.8](#478-other-3d-options-brief) | Glare, stress, fibre orientation; extended depth of field | Lower effective resolution |
| **X-ray camera systems** | Camera views a phosphor or scintillator that converts X-rays to visible light | Internal inspection, foreign bodies | Radiation safety, specialist integration |

**High speed recording for process diagnostics**

- **Online recorders** stream images to PC memory or disk. Recording length is long, but speed is limited by the interface (roughly 4 GB/s at best in 2015). **Offline recorders** store images in the camera (typically 16 or 32 GB), allowing higher speeds but shorter sequences, and can be controlled from a modest laptop.
- **Ring buffer triggering** records continuously and keeps a set amount of footage before and after the trigger, which is essential for catching what led up to a fault.
- **Image content triggers** start recording when a defined image region changes in brightness or shows movement, removing the need for an external sensor.
- High speed cameras can pay for themselves after a single recorded fault when a small mechanical error causes large scrap volumes.

[↑ Back to contents](#contents)

---

## 5. Lighting and optics guidance

Lighting design usually decides whether an inspection works, yet it is the element most often underestimated. Choose lighting to create contrast for the feature of interest, to remove variation from everything else, and to make the result immune to changes in ambient light. Even experienced engineers usually confirm a lighting concept by trial on real samples.

**Questions that determine the lighting**

- Is the application monochrome or colour?
- How fast does the part move past the camera?
- How large an area must be lit?
- What is the part's geometry, surface structure, reflectivity and colour?
- Which features matter, and which should be suppressed?
- What service life is needed, and what are the mechanical and environmental constraints?

### 5.1 Lighting techniques

**Bright field versus dark field.** Imagine replacing the part with a flat mirror. In **bright field** lighting, light reflected by the mirror enters the lens, so flat areas look bright. In **dark field** lighting, the mirror would reflect the light away from the lens, so flat areas look dark and only light scattered by edges, scratches, particles or engraving reaches the camera.

![Side view diagrams of eight lighting techniques: bright field, dark field, coaxial, dome, diffuse backlight, collimated backlight, dark field backlight and cross polarised](images/lighting-techniques.svg)

| Technique | Geometry | Reveals | Best for | Watch out for |
|---|---|---|---|---|
| Bright field (direct, ring light) | Light reflects from the surface into the camera | Dark features on bright surfaces, general appearance | Diffuse, non reflective parts, print, labels | Glare and hot spots on shiny parts |
| Dark field (low angle) | Light arrives at a shallow angle, close to the part; only scattered light reaches the camera | Scratches, edges, texture, engraved characters, particles | Metal scratches, embossing, coins, DPM codes | Sensitive to height and tilt, hot spots |
| Standard coaxial (on axis) | Beam splitter sends light along the optical axis | Flat specular surfaces evenly; features that scatter appear dark | Polished flat metal, silicon wafers, flat PCBs, reflective labels, print | Only for flat surfaces with little profile |
| Advanced coaxial | Coaxial light with an extra reflection chamber for more even output | Uneven reflective surfaces with minimal highlights | Printed foil packaging, wrinkled paper and foils, screw threads, populated PCBs, mouldings | Bulk |
| Collimated coaxial | Parallel rays from a point source through a collimating lens | Shallow dents and flaws on flat reflective parts (they reflect light out of the lens and appear dark) | Coin cell batteries, polished plates, flat glass | Very flat parts only |
| Dome (cloudy day) | Hemispherical diffuse illumination | Curved and glossy surfaces without hot spots | Ball bearings, keypads, cans, blister packs, solder joints | Dark spot at the centre from the camera hole; bulky |
| Dome with coaxial fill | Dome plus a coaxial source in front of the camera | As dome, without the central dark spot | Shiny curved parts needing fully even light | Size, cost |
| Flat dome | Flat diffuser with a patterned hole template | Near dome performance in a slim package | Space constrained shiny parts | Smaller working range |
| Diffuse backlight | Diffuse light behind the part | Silhouette, through holes, outline, fill level, presence | Gauging, hole checks, bent or missing pins, bottle fill level | Stray light blurs edges; not for surface detail |
| Collimated (telecentric) backlight | Parallel light behind the part, often with a telecentric lens | Sharp, high contrast edges even on transparent or blurred edged parts | Precision gauging, transparent parts, drawn wire | Size grows with field of view |
| Dark field backlight | Dark field light behind a transparent part | Scratches, embossing and raised lettering as bright features on dark | Glass and clear plastic inspection; reading embossed text | Use a shallow depth of field to separate the upper and lower surfaces |
| Transmissive (edge injected) | Light injected into the edge of a transparent sheet | Only scratches, cracks or deformation scatter light out | Flat glass and acrylic sheets | Needs access to edges |
| Focused line light | LEDs focused through a rod lens into a narrow, intense line | Even, very bright line across a web | Line scan web inspection | Alignment with the sensor line |
| Focused spot on a feature | Light concentrated on one area only | The feature, with the rest of the part left dark | Connector pins, a single feature on a complex part | Precise positioning |
| Structured or patterned | Projected lines, grids, dots, fringes | Form, height, flatness, volume, alignment marks | 3D measurement, food volume, warping | Calibration; see [4.7](#47-depth-cameras-and-3d-sensing) |
| Strobed (pulsed) lighting | Short high intensity pulses synchronised with exposure | Freezes motion | Moving parts, high speed lines | Synchronisation, LED current limits, safety |
| Multi angle or multi colour (RGB dome) | Several directions or colours in one or more shots | Surface orientation, solder joint shape | PCBs, assembly inspection | Set-up tuning |
| Polarised (crossed or parallel) | Polariser on light and analyser on lens | Suppresses specular glare, shows stress (birefringence) | Shiny metal, glass and plastics, films, sealant beads | Loses much of the light; analyser alignment |
| UV and fluorescence | UV excitation, visible emission | Residues, adhesives, contaminants, some coatings | Glue bead, oil film, fluorescent tracers | Safety, UV compatible optics |
| IR and NIR lighting | Longer wavelength | Flattens colour differences, sees through some dyes and print, rejects visible ambient light | Dark plastics, black print on coloured items | Fails in sunlight; sensor sensitivity must match |
| Photometric stereo or shape from shading | Several directional lights in sequence, often in a dome | Surface normals, slope, curvature, fine relief | Shiny machined parts, embossed, textured and engraved parts | Static part needed |

### 5.2 Lighting choices by surface type

| Surface | Recommended lighting | Typical camera or sensor | Avoid |
|---|---|---|---|
| Matte, flat (paper, matte plastic) | Bright field diffuse; scattering surfaces spread light evenly | Mono or colour area or line scan | Strong specular sources |
| Shiny flat metal | Coaxial diffuse, dark field, cross polarisation; collimated coaxial for shallow dents | Mono, polarised | Small point sources, which create a single intense spot |
| Shiny curved or undulating (bearings, polished parts, foil wraps) | Dome, flat dome or advanced coaxial flooding the surface from all angles | Mono, polarised | Narrow beam LEDs |
| Angular surfaces | Light from several angles to remove shadows, or a single concentrated angle if only one feature matters | Mono | One direction only |
| Machined metal with tool marks | Dark field aligned to marks, diffuse dome, or shape from shading | Mono | Lighting parallel to the lay (hides defects), or perpendicular, depending on the target |
| Rough castings | Dark field plus diffuse, photometric stereo | Mono, 3D | Only bright field |
| Painted gloss surface | Deflectometry, diffuse tunnel, polarised | Mono or polarised | Direct lighting |
| Transparent glass or plastic | Collimated backlight, dark field backlight, edge injection, crossed polarisers | Mono, polarised | Bright field only |
| Translucent materials | Backlight or transmitted, front light for surface | Mono or colour | Laser triangulation (subsurface scatter) |
| Textile and woven | Transmitted plus reflected, multi angle, focused line light | Line scan, colour | Uneven line lighting |
| Carbon fibre and dark composites | Low angle directional with polarisation, diffuse dome for gaps | Line scan or area, polarised | Low power lighting (dark surface absorbs) |
| Food (organic, variable) | Diffuse, multi wavelength, NIR or SWIR | Colour, hyperspectral | Hot spots and shadows |
| Electronics (PCB, solder) | RGB multi angle dome, coaxial, advanced coaxial | Colour or mono | Single direction light |

### 5.3 Wavelength and colour

- **Same colour as the object makes it bright, the complementary colour makes it dark** on a monochrome camera. Use a red light to darken blue features, or blue to darken red ones. A coloured filter on the lens works the same way.
- **Cameras do not see like people.** Silicon sensors are much more sensitive to near infrared than the eye and peak in the green to red region, so check contrast with the actual camera and lighting.
- **Shorter wavelengths (blue, UV)** give higher potential resolution and scatter more from surfaces. Visible light resolves features down to about 0.5 µm; finer, submicron features need UV with a UV sensitive camera and UV lenses. Blue suits shiny metals and projected 3D patterns.
- **Longer wavelengths (red, NIR)** penetrate some dyes, inks and plastics, suit dark materials, and reduce the influence of visible ambient light when combined with band pass filters. IR flattens colour differences, which helps when reading dark print on coloured items.
- **Monochromatic light improves sharpness.** Lenses focus different colours at slightly different points (chromatic aberration), which blurs edges. Red LED lighting with a matching red filter gives a noticeably sharper image than white light. If white light is essential, use colour corrected lenses.
- **Use band pass filters** matched to the LED peak to reject ambient light. This is often more effective than shielding alone.
- **Colour applications need balanced white light.** White LEDs are blue rich (a blue LED plus phosphor), so their spectrum differs from halogen, fluorescent and daylight sources. For absolute colour measurement use a colour corrected light and camera combination and a defined colour space (RGB, HSV, HSL or CIE L\*a\*b\*). Printed inks mix subtractively; light mixes additively.

### 5.4 Resolution and optics sizing

**Pixels per feature.** Reliable detection usually needs the smallest defect to cover about **3 × 3 pixels**, and reliable edge detection about **4 pixels** across the detail. Measurement needs more, improved with subpixel edge methods. With a Bayer colour sensor, roughly double the pixel count. Confirm by trial. `[CONFIRM]` project specific acceptance criteria. See the worked examples in 4.0.5.

**Field of view and resolution.**

`pixel size on the object = field of view ÷ number of pixels across that axis`

`required pixels across = (field of view ÷ smallest feature) × pixels per feature`

![At least 3 by 3 pixels on the smallest defect, about 4 pixels across an edge, and the formula for pixels needed](images/pixels-per-feature.svg)

**Basic lens relationships (thin lens approximation)**

| Quantity | Relationship | Practical meaning |
|---|---|---|
| Magnification β′ | image size ÷ object size (y′ ÷ y), also image distance ÷ object distance | Required β′ = sensor size ÷ field of view |
| Thin lens equation | 1 ÷ f′ = 1 ÷ a + 1 ÷ a′ (f′ focal length, a working distance, a′ image distance) | Estimates focal length for a given working distance; real lenses differ, so check with the vendor's calculator |
| F-number | focal length ÷ effective aperture diameter | Standard stops 1.4, 2, 2.8, 4, 5.6, 8, 11, 16, 22; each step halves the light |
| Field of view | sensor size × (a − f′) ÷ f′ | The shorter form, sensor size × a ÷ f′, is close only when a is much longer than f′. It reads 5% too wide at a = 20 f′ and 20% at a = 6 f′ |
| Depth of field | Grows as the aperture closes and as magnification falls | Closing the aperture too far makes diffraction limit sharpness, at a point set by pixel size (see the table below). A blur spot of one pixel is a strict limit; up to two pixels is a common allowance |
| Minimum object distance | Shortest focus distance of a standard lens | Extension tubes allow closer focus but lose infinity focus, reduce light and depth of field; prefer a lens designed for the distance |

**Depth of field calculation**

1. Set the largest acceptable blur spot on the sensor: `c = k × pixel size`, with k from 1 (strict) to 2 (common). Confirm k by trial.
2. Find the hyperfocal distance: `H = f′² ÷ (N × c) + f′`, where N is the F-number.
3. Find the limits: `near = a (H − f′) ÷ (H + a − 2f′)` and `far = a (H − f′) ÷ (H − a)`. If a is equal to or greater than H, the far limit is infinity.
4. Depth of field is far minus near.

*Example:* a 25 mm lens at F4, focused at 500 mm, with 3.45 µm pixels and k = 2, is sharp from about 490 mm to 511 mm: a depth of field of 21 mm. These formulas do not apply to telecentric lenses.

**Diffraction sets the smallest useful aperture**

Even a perfect lens spreads a point of light into a spot (the Airy disc) of diameter `2.44 × wavelength × N × (1 + β′)`. When the spot covers more than about two pixels, extra pixels add little detail. These limits are for green light (550 nm) and low magnification:

| Pixel size | F-number at which the spot covers 2 pixels |
|---|---|
| 2.4 µm | F3.6 |
| 2.74 µm | F4.1 |
| 3.45 µm | F5.1 |
| 4.5 µm | F6.7 |
| 5.86 µm | F8.7 |
| 9 µm | F13 |

You can close further to gain depth of field, but the image softens. At high magnification the limit arrives sooner: at 1:1 the spot is twice as large. Blue light gives a smaller spot than red. If you need both fine detail and depth, consider focus stacking, a tilted (Scheimpflug) sensor or 3D.

**Pixels for measurement.** Size a gauging camera from the tolerance, not from the feature. If edge location repeats to about 0.1 pixel on well lit silhouettes, a pixel of 0.05 mm gives about 0.005 mm from this source alone. Calibration, temperature and part tilt add to it (section [12.2](#122-dimensional-measurement-and-cmm-style-tasks)).

![Field of view, working distance and image distance through a lens, and depth of field for open and closed apertures](images/lens-geometry.svg)

**Matching lens and sensor**

- **Image circle ≥ sensor diagonal**, otherwise the image corners shade or vignette.
- **Lens resolution ≥ pixel resolution.** Resolution is expressed by the modulation transfer function (MTF) in line pairs per mm. Smaller pixels need better and dearer lenses. A camera with larger pixels and a cheaper lens is sometimes the lower cost system.
- **MTF falls towards the image edge,** often by a factor of two or three, and differs between tangential and sagittal directions. Compare MTF curves only at the same aperture and test conditions.
- **Distortion.** Short focal lengths distort more (barrel or pincushion). Software correction cannot allow for part depth, so for measurement choose a low distortion lens, or a longer focal length at a greater working distance.
- **Vignetting and shading.** Brightness falls towards the image edge from mechanical vignetting (image circle too small), cos⁴ fall-off (longer, more oblique light path) and sensor microlens shading at steep angles. Remedies: longer focal length, smaller sensor, image side telecentric lens, and flat field correction.

**Other parameters**
- **Shutter.** Use global shutter for moving objects. Rolling shutter can skew or distort motion.
- **Exposure and motion blur.** Maximum blur should be a fraction of a pixel, so required exposure time is `exposure ≤ blur limit (m) ÷ speed (m/s)`. Strobed lighting shortens effective exposure.
- **Mechanical stability.** Use metal bodied lenses with locking screws for focus and iris; glued elements and shock rated lenses suit harsh environments.

**Enclosures and environment.** Block ambient light, manage vibration, use IP rated housings for washdown, and control temperature for stable calibration.

### 5.5 Lens types

| Lens type | Characteristics | Use for | Avoid for |
|---|---|---|---|
| Standard resolution fixed focal (entocentric) | About 4.5 to 100 mm focal length, MTF around 70 to 90 lp/mm, optimised for focus to infinity **(2016 figure)** | General inspection with sensors up to about 1 MP | Small pixels, precise measurement; short focal lengths add fisheye distortion |
| High resolution fixed focal | MTF above about 120 lp/mm, distortion below about 0.1% **(2016 figure)** | Small pixel cameras, measurement | Cost sensitive, low resolution systems |
| Macro | Specified by magnification, fixed working distance and often fixed iris, field of view close to the sensor size, very low distortion | Small parts, electronics, close-up gauging | Changing working distance |
| Zoom and varifocal | Variable focal length; zooms stay focused, varifocals refocus when zoomed | Set-up flexibility, dynamic scenes | Repeatable measurement (moving elements are less stable) |
| Multi chip (prism) lenses | Corrected for the prism of 3 chip cameras, short rear protrusion | 3 chip colour cameras | Standard cameras |
| Large format | F-mount, M42, M58 or M72, often modular with focus adapters and spacers | Line scan and large sensors | Small sensors |
| **Telecentric (object side)** | Accepts only parallel rays, so magnification stays constant with distance and perspective error disappears; front aperture must be at least the size of the field of view | Gauging 3D parts, bent pins, vibrating wire, parts at varying height | Large fields (lens becomes large and costly) |
| Bi-telecentric | Telecentric on object and sensor sides | The most demanding measurements; stays accurate slightly out of focus, removes sensor shading | Cost |
| Hypercentric or pericentric | Sees the top and sides of a part in one view | Cylindrical bores, bottle and can sides | Measurement |
| Liquid (electrically tunable) | Polymer or liquid lens reshaped by current; refocuses in about 1.4 to 15 ms, rated above a billion cycles | Parts or boxes of varying height, code reading at random distances, focus stacking | Where fixed focus suffices |
| NIR corrected | Sharp in both visible and NIR | Mixed daylight and NIR lighting | Pure visible work |
| UV and IR specific | Quartz or CaF₂ for UV; germanium, zinc selenide or chalcogenide glass for LWIR | Non visible imaging | Visible work |
| Wide angle | Large view at short distance | Enclosures, cell monitoring | Measurement (distortion) |

![A standard lens shows a nearer pin larger; a telecentric lens shows both pins the same size](images/telecentric-vs-standard.svg)

**Lens coatings** reduce reflections and improve transmission, and can be tuned for IR. Standard glass absorbs UV, hence quartz or CaF₂ for UV work.

### 5.6 Sensor formats and lens mounts

Sensor "inch" sizes are legacy tube formats and do not equal the physical size. Always choose a lens rated for the sensor format or larger.

| Format | Diagonal | Width × height (mm) |
|---|---|---|
| Small field format (35 mm) | 43.3 mm | 36 × 24 |
| 4/3″ | 21.6 mm | 17.3 × 13 |
| 1.2″ | 21.4 mm | 15.15 × 15.15 |
| 1″ | 15.8 mm | 12.7 × 9.5 |
| 2/3″ | 11.0 mm | 8.8 × 6.6 |
| 1/1.8″ | 8.9 mm | 7.18 × 5.32 |
| 1/2″ | 8.0 mm | 6.4 × 4.8 |
| 1/3″ | 6.0 mm | 4.8 × 3.6 |
| 1/4″ | 4.6 mm | 3.65 × 2.74 |

| Mount | Flange distance | Typical use | Notes |
|---|---|---|---|
| S-mount (M12 × 0.5) | Not defined | Board level and micro head cameras | Little adjustment |
| C-mount (1″ × 32 TPI) | 17.526 mm | Most machine vision cameras | Widest choice of lenses and accessories |
| CS-mount (1″ × 32 TPI) | 12.526 mm | CCTV, cost sensitive | A C lens fits a CS camera with a 5 mm spacer; a CS lens cannot focus on a C camera |
| F-mount (bayonet) | 46.5 mm | Line scan and large sensors | Quick lens change |
| M42, M58, M72 threads | Varies | Line scan and high resolution sensors | More robust than bayonet; T-mount (M42) does not define back focus, so check compatibility |
| Canon EF | Bayonet | Large format with motorised focus and iris | Needs camera support |

### 5.7 Optical filters

| Filter | What it does | Typical use |
|---|---|---|
| Band pass and interference | Passes a narrow band only | Matching an LED or laser to reject ambient light; fluorescence; protecting the sensor from laser light |
| Longpass | Blocks shorter wavelengths (cut-on from about 400 to 820 nm in standard ranges) | Fluorescence, wavelength sorting |
| Shortpass | Blocks longer wavelengths (cut-off from about 615 to 850 nm) | Fluorescence, wavelength sorting |
| Coloured | Blocks part of the visible band | Raising contrast on monochrome cameras; not for colour cameras |
| Neutral density (grey) | Reduces all visible light equally | Too much light where aperture or exposure cannot reduce it |
| IR cut | Blocks IR, passes visible | Colour cameras, to match human colour perception |
| UV cut | Blocks UV | Protecting the sensor and front lens |
| UV and IR cut (daylight pass) | Passes visible only | Strong sunlight or IR rich artificial light |
| Daylight cut (visible block) | Passes IR only | IR lighting with immunity to changing ambient light |
| Polarising (linear, circular) | Passes one polarisation direction | Glare suppression with a matching polariser on the light; stress imaging |
| Diffusers (on lights) | Convert direct LED light to diffuse | Removing hot spots, at some loss of intensity |
| Protective windows | Clear cover | Protecting the lens in dirty environments |

### 5.8 Light sources and lighting control

| Source | Life | Strengths | Limitations | Use |
|---|---|---|---|---|
| LED | Around 50,000 h to 70% output in continuous use; much longer when strobed | Stable, uniform, any colour from UV to IR, instant switching, can be overdriven | Heat reduces life and output; white LEDs are blue rich | Default choice |
| Fluorescent | Around 10,000 h or more, but output and colour drift much sooner | Large, cheap, high intensity areas | Flicker with AC supply affects short exposures. Most T5 and T8 tubes can no longer be placed on the EU market (since August 2023) or the GB market (since February 2024) | Existing systems only: plan the change to LED |
| Laser diode | Depends strongly on temperature | Thin, bright, coherent lines and patterns | Speckle, eye safety classification, cost | Triangulation, alignment |
| OLED | Up to about 50,000 h | Very thin, large, even emitting surfaces, little heat | Young technology, mainly backlights | Slim backlights |
| Halogen | Short | Broadband, smooth spectrum | Heat, drift, short life | Hyperspectral and colour reference |

**Making LEDs last and stay stable**

- **Use a current controlled lighting controller.** LEDs are current driven, so a small supply voltage change causes a large output change. Controllers give far more consistent intensity.
- **Strobe.** Switching on only during exposure extends life. For example, a 10 ms exposure every 100 ms extends life roughly tenfold.
- **Overdrive** short pulses above the continuous current rating to raise intensity for fast exposures or to compensate for polarisers and filters. The permissible overdrive rises with the time between pulses; LEDs must cool between pulses.
- **Manage heat.** Ambient temperature of 40 °C roughly halves mean time between failures compared with 25 °C. Quality lights use solid aluminium housings with fins, thermal bonding between board and housing, and graded LEDs. Where passive cooling is not enough, use forced air, liquid cooling or Peltier (thermoelectric) cooling, and avoid condensation.

**Lighting control modes**

| Mode | Purpose |
|---|---|
| Strobe | Freeze motion, extend life, raise intensity |
| Intensity control | Set brightness precisely by current |
| Dynamic intensity control | Compensate for LED ageing, ambient changes, or parts with different finishes |
| Multi camera sequencing | Ensure each camera's light fires only during its own exposure so stations do not interfere |
| Decision based (product based) lighting | Switch lighting set-ups per product or per inspection step, so one station handles several products |
| Timed pulse pairs | Particle image velocimetry and fluorescence timing in scientific work |

### 5.9 Illumination safety

**Lasers** are classified by output power and wavelength under IEC/EN 60825-1 (IEC 60825-1:2014, with EN amendment A11:2021 in Europe; a revision appears to be in draft, so check before you specify). Classes run from 1 and 1M (eye safe under normal use; 1M becomes hazardous with magnifying optics), 1C (contact use, mainly medical and cosmetic), through 2 and 2M (visible, protected by the blink reflex), 3R (use with caution), to 3B and 4 (hazardous, requiring a laser safety officer, interlocks, key switches, warning labels, eye protection and training). Spreading the beam into a fan changes the class, so check the classification of the complete laser and optic. Even "eye safe" lasers should never be aimed at people.

**LEDs** are assessed under IEC/EN 62471 for photobiological safety, in four risk groups: exempt, group 1 (low risk), group 2 (moderate risk, protected by aversion to bright light) and group 3 (high risk even for brief exposure). UV and IR LEDs need special care because the eye cannot see whether they are on: do not look into them, wear suitable eye protection, limit skin exposure to UV, and fit warning labels. Visible LED lights are safe under normal viewing conditions.

Within the EU, lighting products and power supplies must also meet the EMC, low voltage and, where relevant, machinery requirements and carry CE marking. Section [10.8](#108-regulation-and-cyber-security) covers rules that are changing.

[↑ Back to contents](#contents)

---

## 6. Image processing

Image processing prepares raw sensor data so that detection, measurement or learning methods can work reliably. Good preprocessing reduces variation that would otherwise have to be learned or tolerated downstream.

### 6.1 Processing toolbox

| Stage | Techniques | Purpose | Typical use |
|---|---|---|---|
| **Sensor correction** | Dark frame subtraction, flat field (shading) correction, defective pixel mapping, gain and offset calibration | Remove fixed pattern noise and uneven illumination | Line scan, hyperspectral, low light |
| **Geometric correction** | Lens distortion correction, perspective rectification, image registration, stitching | Metric accuracy and consistent geometry | Measurement, multi camera, web inspection |
| **Camera calibration** | Intrinsic and extrinsic parameters, hand eye calibration, stereo calibration, pixel to mm scale | Convert pixels to real world units, align cameras and robots | All metrology and robot guidance |
| **Colour processing** | White balance, colour correction matrix, colour space conversion (RGB, HSV, CIE L\*a\*b\*), ΔE calculation | Accurate, repeatable colour measurement | Colour inspection and sorting |
| **Noise reduction and filtering** | Gaussian, median, bilateral, non local means, morphological filters, frequency domain filters | Reduce noise while preserving edges | Low light, high gain, texture suppression |
| **Contrast enhancement** | Histogram equalisation, CLAHE, gamma, HDR (multi exposure fusion) | Reveal low contrast features, handle wide dynamic range | Shiny parts, mixed reflectance |
| **Segmentation and thresholding** | Global, adaptive (dynamic), Otsu, colour threshold, watershed, region growing | Separate object from background | Blob analysis, defect extraction. A fixed global threshold fails when lighting varies; dynamic thresholds based on the local intensity distribution are more robust |
| **Morphology** | Erosion, dilation, opening, closing, skeletonisation, geodesic operations | Clean masks, remove structures below a size, separate touching objects | Cleaning thresholded defects; splitting touching coins or parts before blob counting |
| **Image arithmetic** | Addition, subtraction, logical operations between images or with constants | Highlight differences | Subtracting a golden template from the live image to show missing or extra features |
| **Look-up tables (LUTs)** | Map each input grey value to an output value | Very fast contrast, brightness, gamma and binary thresholding, often in camera or frame grabber hardware | Real-time enhancement at line rate |
| **De-warping and unwrapping** | Perspective correction, cylindrical de-warp, polar unwrap | Turn curved or angled views into flat, straight images | Labels on bottles, text around coins or caps, angled camera views |
| **Edge and feature extraction** | Sobel, Canny, subpixel edge fitting, corner and keypoint detectors, Hough transforms, gradient histograms | Locate edges and shapes, measurement | Gauging, alignment |
| **Texture analysis** | Gabor, local binary patterns, co occurrence matrices, wavelets, frequency analysis | Detect irregularities in repeating textures | Textile, paper, wood, carbon fibre |
| **Frequency domain methods** | FFT filtering, notch filters | Remove periodic patterns, detect weave faults | Textiles, screens, printed patterns |
| **Spectral processing** | Radiometric calibration, spectral normalisation, PCA, band selection, spectral unmixing, derivative spectra | Reduce hyperspectral data, extract discriminating features | Hyperspectral and multispectral |
| **3D processing** | Point cloud filtering, registration (ICP and variants), mesh generation, plane and cylinder fitting, surface comparison to CAD, GD&T evaluation | Convert 3D data to measurements | CMM style inspection, flatness, volume |
| **Polarisation processing** | Stokes parameters, DoLP, AoLP, specular removal | Reveal stress, remove glare | Polarised camera applications |
| **Image quality metrics** | Sharpness, SNR, MTF, uniformity | Verify the acquisition meets requirements | Commissioning and monitoring |

![The same defect image as raw, flat field corrected, thresholded, cleaned by morphology and measured](images/image-processing-steps.svg)

### 6.2 Practical guidance

- **Process in the right order.** Sensor correction first, then geometric correction, then enhancement, then analysis. Applying contrast stretching before shading correction bakes in errors.
- **Keep a raw image archive** with metadata (exposure, gain, lighting, part ID) so that algorithms can be re-tuned or models retrained.
- **Never rely on automatic gain or exposure** in an inspection setup. Fix them for repeatability.
- **Calibrate regularly** and record calibration verification results. Temperature and mechanical drift change geometry and colour.
- **Prefer simple preprocessing for AI.** Heavy filtering can remove subtle defect signal. Match preprocessing between training and deployment exactly.
- **Prefer optics over software correction for measurement.** Software can correct lens distortion in a plane, but not errors that depend on part depth. Choose low distortion or telecentric optics first.
- **Spatial filtering (convolution) is the norm** for speed. Frequency domain (Fourier) filtering is reserved for periodic patterns such as weaves and screens.

### 6.3 Where processing runs

| Location | Typical functions | Benefit | Limitation |
|---|---|---|---|
| Camera (FPGA or embedded processor) | Defect pixel and flat field correction, LUTs, Bayer conversion, thresholding, run length encoding, compression; full inspection in smart cameras | Less bandwidth and host load | Limited processing; firmware dependent |
| Frame grabber (FPGA, sometimes GPU or DSP) | Flat field correction, Bayer and colour conversion, filtering, image arithmetic, sensor artefact correction, application specific logic; real-time I/O and reject timing | Deterministic, offloads the CPU at very high data rates | Specialist programming (VHDL or graphical FPGA tools) |
| Host CPU | Most analysis and AI inference on smaller systems | Flexible, easy to develop | Must be multithreaded to use all cores; timing less deterministic |
| GPU | Parallel image operations and deep learning inference | Very high throughput | Data transfer overhead; vendor tie-in if programmed directly (for example CUDA) |

**Software architecture points**

- Acquire into a **ring buffer** (or at least double buffering) so processing can briefly fall behind acquisition and catch up without losing images.
- Use **thread safe** libraries and assign tasks to cores deliberately in multi camera systems, where automatic scheduling can give variable timing.
- Choose software that supports the hardware you need, including multiple asynchronous cameras and line scan, with low level control. Check licensing, upgrade costs, release history and long-term support before standardising on a platform.
- Implementations of the "same" tool differ greatly between vendors in robustness to lighting and part variation. Test candidates on your own images, and be wary of very simple embedded vision sensors for variable conditions.

[↑ Back to contents](#contents)

---

## 7. Traditional machine vision

**What it is.** Rule based image analysis using explicit algorithms (thresholds, edge detection, geometric matching, measurement) with parameters set by an engineer. Also called classical, rules based or deterministic vision.

**The inspection sequence.** Most inspections follow four steps:

1. **Acquire** the best possible image of the feature: trigger timing, exposure short enough to avoid motion blur, lighting and filters chosen to show the defect.
2. **Locate** the part. Mechanical fixturing is ideal but rarely removes all movement, so a "fixture" or anchor is found in the image (two edges, or one or two patterns) and every later tool is positioned relative to it. A larger search range takes more time.
3. **Inspect** with the tools below. Complexity, and so cycle time, varies widely.
4. **Decide and communicate.** Combine tool results into pass or fail, measurements or data, and send them to the PLC or reject mechanism, timed to the part's position downstream.

**Core tools**

| Tool | What it does | Typical use |
|---|---|---|
| Pixel statistics | Grey value histogram and statistics in a region | Simple presence and absence checks |
| Blob analysis | Finds connected regions in a binary image and measures area, perimeter, centroid, holes, moments | Presence, counting, defect size, sorting components |
| Edge and caliper (gauging) tools | Detects edges along scan lines to measure distance, width, angle, circle centres, pitch of repeating features | Gauging, tolerance checks, pin spacing, gear teeth |
| Pattern and template matching | Finds known shapes and patterns (see the comparison below) | Part location, alignment, orientation, pick and place |
| Feature matching | Matches keypoints between images | Registration, stitching |
| Colour analysis | Colour thresholding, ΔE comparison, colour histograms | Colour verification, sorting |
| Texture and statistical analysis | Variance, entropy, frequency measures | Surface roughness cues, uniformity |
| Barcode, data matrix and OCR/OCV reading | Decodes codes and reads text with trained fonts | Traceability, label verification |
| 3D rule based tools | Plane fit, height difference, volume, profile comparison, gap and flush | Height, flatness, fill, volume |
| Fiducial and calibration target detection | Locates reference marks | Alignment, calibration |
| Subpixel measurement | Edge and centroid fitting beyond one pixel | High precision gauging |
| Print quality inspection (golden template) | Aligns the live image to a master for position, scale and rotation, then compares with set tolerances; masks exclude variable data such as serial and batch numbers | Labels, packaging, pharmaceutical and food print |
| 2D calibration | Converts pixels to real world units and removes perspective and lens distortion | Measurement in mm, robot guidance |
| Movement detection (block matching optical flow) | Divides the image into blocks and estimates their displacement | Bulk flow on conveyors, process monitoring |

**Pattern matching methods compared**

| Method | How it works | Strengths | Weaknesses | Use for |
|---|---|---|---|---|
| Normalised greyscale correlation | Compares pixel intensities with a template | Simple, widely available | Sensitive to lighting change; poor with rotation, scale change and partial occlusion (each extra angle or scale needs another model and slows the search) | Fixed orientation, well lit parts |
| Geometric (edge based) search | Builds a model from selected edge features | Largely invariant to rotation and scale with little speed penalty; tolerant of lighting change and partial occlusion | Needs clear edges | The default for location and alignment |
| Decision tree classifiers | Learn features, including the absence of features, from several images per class | Fast even with large models; separates very similar patterns | Needs several examples per class | High speed recognition, OCR and OCV |
| Support vector machines and regularised classifiers | Learn a classifier from examples; regression variants can estimate position, rotation, scale and even 3D pose from a 2D image | Handle organic or complex shapes that cannot be modelled analytically | Need more training effort and expertise | Food grading, textures, paper types, vehicle types, polymorphic parts |

These learned classifiers are "classical" machine learning: lighter and easier to deploy than deep learning, and still useful where training data or compute is limited (section [8](#8-ai-methods-for-detection-and-classification)).

**Codes and OCR in practice**

- **Reading versus grading.** Data Matrix and QR codes include error correction, so a reader may decode a code that is only about 80% intact. That does not mean the code meets its print standard or will read reliably downstream. **Code verification** grades symbol contrast, damage and distortion (numeric grades 4 down to 0, or letters A to F, under ISO/IEC 15415:2024 for 2D codes, ISO/IEC 15416:2025 for linear codes and ISO/IEC 29158:2025 for direct part marks).
- **OCR tool types.** Contour based OCR handles scale and rotation well on clean backgrounds; contrast based OCR is more robust when contrast is poor or variable. Check support for proportional fonts, easy teaching of new fonts, and rejection of complex backgrounds such as security print.
- **Curved text.** Polar unwrap or cylindrical de-warp turns circular or curved print into straight lines before OCR.

**Strengths**
- Deterministic, explainable and easy to validate and document.
- Fast, runs on modest hardware (smart cameras, embedded).
- Needs few or no defect examples.
- Excellent for geometry, measurement and alignment.
- Mature tool support and long operational history.

**Limitations**
- Struggles with high natural variation (organic products, castings, textured surfaces) and ill defined defects.
- Requires careful, often manual, tuning and can be brittle to lighting and part changes.
- Many parameters to maintain across product variants.

**Best fit use cases**
- Dimensional checks with tight tolerances.
- Presence, absence, counting, position and orientation.
- Code reading and OCR with controlled fonts.
- Pass or fail inspection of consistent, well lit parts.
- Alignment and guidance for robots.

**Choose when** the appearance is consistent and the pass or fail criteria are well defined, or when the application must be fully explainable.

[↑ Back to contents](#contents)

---

## 8. AI methods for detection and classification

AI (deep learning) learns features from examples instead of relying on hand written rules. It is most valuable where appearance varies, where defects are hard to define mathematically, or where many classes must be distinguished.

### 8.1 Choosing the task type

| Task | Output | Answers the question | Typical industrial use |
|---|---|---|---|
| **Classification** | One label per image or region | What is it? Good or bad? Which type? | Pass or fail, defect type, material or grade, product identification |
| **Object detection** | Boxes with class labels and scores | Where are the objects or defects, and what are they? | Locating defects, counting, parts on conveyors, tracking input |
| **Semantic segmentation** | Class label for every pixel | Which pixels belong to which class (defect or background)? | Defect area measurement, weld seam or coating extent |
| **Instance segmentation** | Separate mask per object | Which pixels belong to each individual object? | Touching parts, individual defects, bin picking |
| **Panoptic segmentation** | Semantic labels for "stuff" plus separate instance masks for "things" | Complete scene understanding in one output | Complex scenes with background regions and countable objects |
| **Key point detection** | Coordinates of landmarks | Where are specific points (corners, holes, grasp points, joints)? | Pose, alignment, robot grasping, measurement |
| **OCR** | Text strings | What does the text say? | Serial numbers, labels, dates, dot peen marks |
| **Anomaly detection** | Anomaly score and map | Does it look different from normal? | Unknown defects, scarce defect data |
| **Tracking** | Identity over time | Which object is which across frames? | Counting, conveyor sorting, flow analysis |

![The same defect scene answered by classification, detection, semantic segmentation, instance segmentation, key points and anomaly detection](images/ai-task-types.svg)

### 8.2 Classification

**What it is.** Assigns a label to an entire image or a cropped region. Examples include good versus bad, defect type A, B or C, or material grade.

**Typical architectures.** Convolutional networks (ResNet, EfficientNet, MobileNet), vision transformers and hybrids, often pretrained and fine tuned.

**Strengths:** simple labelling (one label per image), fast training and inference, strong baseline for pass or fail and defect type.

**Limitations:** does not tell you where the defect is or its size, class imbalance (few defect images), sensitive to dataset shift.

**Data guidance (indicative).** Supervised classification typically needs a representative set of both good and defective examples per class. A few tens of examples per class can be enough for simple, consistent problems with pretrained models and augmentation, while hundreds to thousands are common for variable appearance. `[CONFIRM]` by pilot study.

**Use cases:** grading of wood, tiles or leather, solder joint good versus bad, casting surface class, product variant identification, food sorting.

### 8.3 Object detection

**What it is.** Locates and classifies multiple objects per image with bounding boxes (or rotated boxes).

**Typical architectures.** One stage detectors (the YOLO family, SSD, RetinaNet), two stage detectors (Faster R-CNN family), and transformer based detectors (DETR variants such as RT-DETR).

**Strengths:** gives location and count, handles several defects per image, real time options exist.

**Limitations:** bounding boxes do not give accurate shape or area, small defects in large images need tiling or high resolution models, annotation effort higher than classification.

**Use cases:** locating missing components or foreign objects, counting items, defect localisation on boards or panels, detecting items on conveyors for tracking and picking.

### 8.4 Semantic, instance and panoptic segmentation

**Semantic segmentation.** Labels every pixel. Typical models include U-Net and DeepLab families, and lightweight real time variants. Gives defect area and shape, useful for measuring size and for accept or reject limits based on area.

**Instance segmentation.** Produces a separate mask per object (for example Mask R-CNN, YOLO segmentation variants, SOLO family). Needed when objects touch or overlap and each must be counted or measured individually.

**Panoptic segmentation.** Combines semantic segmentation (for amorphous "stuff" such as background, fabric or weld bead) with instance segmentation (for countable "things" such as individual defects or parts) so that every pixel receives one class and, for countable objects, one instance identity. Typical models include Panoptic FPN, Mask2Former and similar unified architectures. The standard metric is **Panoptic Quality (PQ)**, which combines recognition and segmentation quality.

**When panoptic is worth it**
- A scene contains both regions that matter by extent (for example weld bead, coating, backing material) and individual objects that matter by count or position (for example inclusions, screws, fibres).
- Assembly verification where each part and the background carrier must be accounted for.
- Complex robotic picking scenes (stuff such as bin walls plus individual parts).
- Composite layup where ply regions (stuff) and individual defects such as wrinkles or foreign objects (things) must both be reported.

**Limitations:** pixel level annotation is expensive, heavier models, usually more complex deployment. Consider semantic or instance segmentation first and only move to panoptic if one model must deliver both views.

**Use cases:** defect area measurement, coating coverage, weld seam extraction, surface damage mapping, bin picking masks, fibre and ply segmentation, textile region and flaw analysis.

### 8.5 Key point detection

**What it is.** Predicts coordinates of specific landmarks (corners, hole centres, connector pins, fiducials, grasp points, joint locations).

**Typical methods.** Heatmap based networks (HRNet and similar), regression and transformer variants, and keypoint heads on detectors (for example pose variants of YOLO type models). Classical alternatives include corner detectors, feature descriptors and template matching.

**Strengths:** compact outputs, enables pose estimation and alignment with deformable or variable parts, supports robot grasping.

**Limitations:** needs consistent landmark definitions and careful labelling, accuracy limited by pixel resolution and heatmap resolution, so tight metrology still favours classical subpixel methods.

**Use cases:** locating pins and connectors for assembly, 6 DoF pose estimation of parts (with depth data), alignment of deformable objects (cables, flexible packaging), grasp point prediction, human pose for safety or ergonomics.

### 8.6 OCR and code reading

**What it is.** Converts text and symbols in images to characters. Two broad families exist.

| Approach | Description | Good for | Limits |
|---|---|---|---|
| **Classical OCR and OCV** | Trained font libraries, template or feature based, with verification (OCV) against expected strings | Stable fonts, high contrast, controlled lighting, validation of print quality | Struggles with distorted, noisy, low contrast, unusual or varying fonts |
| **Deep learning OCR** | Text detection plus recognition networks (CRNN style, transformer based recognisers, end to end pipelines) | Variable fonts, curved or perspective text, dot peen, embossed, low contrast, mixed backgrounds | Needs training data for unusual marks, harder to guarantee deterministic outputs |
| **Barcode and 2D code readers** | Dedicated decoders (1D, QR, Data Matrix, direct part marking) | Traceability | DPM codes need appropriate lighting (often dark field or dome) |

**Practical notes**
- Lighting is decisive: laser etched or dot peen marks on metal need low angle or diffuse dome lighting. Embossed text on plastic suits dark field or photometric stereo.
- Validate with representative worn, dirty and poorly marked samples, not just ideal ones.
- Combine OCR with logic checks (format, checksum, expected value lookup) to reduce misreads.
- For quality grading of print or codes (ISO/IEC 15415 and 15416 for 2D and linear symbol quality respectively, and ISO/IEC 29158 for direct part marks), use verifiers designed for grading. `[CONFIRM]` standards applicable to your customers.

**Use cases:** batch and lot codes, date codes, serial numbers on parts, nameplates, label verification, pallet and shipping labels, tyre sidewall codes, engraved part IDs.

### 8.7 Anomaly detection (unsupervised and semi supervised)

**What it is.** Learns what "normal" looks like from good samples and flags deviations, often producing a heatmap. Useful when defects are rare, varied or unknown.

**Common approaches.** Feature embedding and memory bank methods (for example PatchCore, PaDiM), student teacher networks (for example STFPM, EfficientAD), reconstruction based models (autoencoders and variants), normalising flows, and few shot or foundation model assisted variants. Open source toolkits such as anomalib collect many of these. The MVTec AD dataset is a common benchmark. Methods that compare patches from a pretrained foundation model can work from a handful of good images (section [8.10](#810-foundation-models-few-labels-and-licensing)).

**Read benchmark scores with care.** Many methods score above 95% on the original MVTec AD dataset, so it no longer separates them. On its harder successor, MVTec AD 2, the authors reported that the best methods stayed below 60% average AU-PRO, a measure of how well defects are localised. A high benchmark score says little about your part: test on your own images, including changes in lighting and position.

**Strengths:** no or few defect examples needed, detects unseen defect types, quick to set up on consistent products.

**Limitations:** sensitive to variation in "normal" (pose, lighting, product variants), may flag harmless variation, localisation and thresholds need tuning, results are harder to explain, and weak on defects subtle relative to normal variation. Usually needs consistent part presentation.

**Use cases:** surface defects on consistent parts (castings, moulded plastic, machined metal, coated sheets), textiles and carbon fibre fabrics, PCB and assembly anomalies, packaging and print variation, early production stage when no defect library exists.

**Typical workflow**
1. Collect several hundred representative good images covering normal variation. `[CONFIRM]` quantity.
2. Train and evaluate on a held out set that includes real or synthetic defects.
3. Set image level and pixel level thresholds from validation data.
4. Collect flagged images and retrain or move to supervised models as defect data accumulates.

### 8.8 Tracking

**What it is.** Maintains object identity across frames or lines. In production, tracking supports counting, sorting, ejection timing, flow monitoring and linking measurements from multiple stations.

**Approaches**

| Approach | Description | Fit |
|---|---|---|
| Encoder or position based tracking | Uses conveyor encoder and trigger to know where an object is | Standard on production lines, deterministic |
| Motion based association | Detector plus Kalman filter and assignment on box overlap (SORT); ByteTrack also uses low score detections to bridge short occlusions | Simple, predictable motion; fast, with no extra training |
| Appearance based association | Adds re identification features so objects can be matched after a gap (DeepSORT, BoT-SORT with re identification) | Crowded or irregular motion, longer occlusions. Of little help when parts look identical |
| Marker or fiducial tracking | Tracks retroreflective, coded or printed markers | Precise 3D tracking, fixtures, robot calibration |
| 3D pose tracking | Estimates 6 DoF pose over time using depth or multi view data | Robot guidance, assembly alignment |

**Practical notes:** use global shutter cameras and strobed lighting for fast motion, synchronise timestamps with PLC and encoder, and define clear handover rules between stations.

### 8.9 AI practicalities

| Topic | Guidance |
|---|---|
| **Labelling** | Define a written defect catalogue with example images, borderline cases and annotation rules. Use more than one annotator and measure agreement. Poor labels are the main cause of poor models |
| **Data balance and coverage** | Collect across shifts, batches, suppliers, lighting drift and seasons. Keep a hold out test set never used in tuning. **Split by part, batch or date, never by image:** several views of one part in both training and test sets leak information and inflate the result |
| **Augmentation** | Use realistic augmentations (small shifts, lighting variation, noise). Avoid augmentations that create impossible parts or change defect meaning |
| **Synthetic data** | Can supplement rare defects, but verify against real data. Do not validate only on synthetic images |
| **Metrics** | Classification: precision, recall, F1, confusion matrix. Detection: mAP at stated IoU thresholds. Segmentation: IoU or Dice. Panoptic: PQ. Anomaly: image level AUROC, plus AU-PRO for localisation. AUROC and pixel accuracy look flattering when defects are rare or small, so also give precision and recall at the chosen threshold. Always report **false reject** and **false accept (escape)** rates in production terms |
| **Explainability** | Provide heatmaps or saliency, store images with decisions, and keep traceable model versions |
| **Deployment** | Choose between PC with GPU, embedded accelerator, or smart camera. Check latency, throughput and thermal limits. Quantisation and model compression can raise speed with small accuracy cost. Export to a portable format (such as ONNX), then repeat the acceptance test on the exported model and target hardware, because results can differ. Size the line on worst case latency, not the average |
| **Lifecycle** | Monitor performance, collect misclassified images, retrain under change control and re validate before release. `[CONFIRM]` governance process |
| **Robustness** | Test against lighting change, new product variants, camera replacement and dirt on optics |
| **Confidence** | A network's score is not a probability. Calibrate it on validation data, set the threshold from the cost of escapes and false rejects, and send uncertain cases to a person |
| **Unfamiliar input** | A classifier gives a confident answer even for a part it has never seen. Add an anomaly or image quality check in front of it |
| **Small defects** | Resizing a 20 MP image to 640 pixels removes small defects. Work out how many pixels the defect covers *at the network input*, then crop to the region of interest or use overlapping tiles |

### 8.10 Foundation models, few labels and licensing

Foundation models are large networks pretrained on very broad image sets. They reduce the labelled data a project needs, but do not remove the need for a good image or for validation.

| Type | What it does | Useful for | Watch out for |
|---|---|---|---|
| **Self supervised backbones** (DINOv2, DINOv3) | Turn an image into general purpose features without task labels | Few shot classification, anomaly detection by comparing patches, image search | Trained mostly on natural images: X-ray, thermal and very fine texture may need fine tuning |
| **Promptable segmentation** (Segment Anything family; SAM 3 also accepts short text prompts and example images) | Returns masks from a click, a box or a phrase | Much faster labelling; masks for picking or measurement | Finds objects and regions, not "defects". Thin, faint scratches are often missed |
| **Open vocabulary detection** (for example Grounding DINO) | Finds objects described in words | First labels, prototypes, unusual objects | Engineering terms may not be understood; slower than a trained detector |
| **Vision language models** | Answer questions about an image in text | Describing defects, searching records, helping an operator | Can state wrong answers with confidence, count and measure poorly, and may vary between runs. Do not use as the accept or reject decision |

**A practical route with few labels**

1. Start with a pretrained backbone and a few dozen good images as an anomaly detection baseline.
2. Use promptable segmentation to draft masks, and have an expert correct them.
3. Train a small, dedicated model on the corrected labels. It is faster, cheaper to run and easier to freeze and validate than the foundation model.
4. Use **active learning**: label next the images on which the model is least certain, instead of a random sample.
5. Compare against the baseline on the same hold out set, and stop when more data no longer helps.

**Check the licence before building.** Code, pretrained weights and training data can each carry different terms.

- **AGPL-3.0:** Ultralytics YOLO uses this licence by default. The supplier states that a paid licence is needed if you do not want to open source the project.
- **Permissive (Apache 2.0, MIT):** generally allow closed commercial use. Some model families license only certain sizes this way, so check the exact variant.
- **Custom model licences:** Segment Anything 3 has its own licence. Read it for each use.
- **Benchmark datasets:** many, including MVTec AD, are licensed for non-commercial use only. Do not train a product on them.

Record the model, version and licence with the project, and keep a local copy of the weights so the system can be rebuilt.

[↑ Back to contents](#contents)

---

## 9. Traditional versus AI, and hybrid approaches

| Criterion | Traditional vision | AI (deep learning) | Hybrid |
|---|---|---|---|
| Part appearance | Consistent | Variable, natural variation | Mixed |
| Defect definition | Clear geometric or intensity rules | Hard to describe, learned from examples | AI finds candidates, rules decide |
| Data needs | Little or none | Examples of good and defective parts | Moderate |
| Setup effort | Engineering time for tuning | Data collection and labelling | Both |
| Accuracy for measurement | Excellent (subpixel) | Limited for tight metrology | Best of both: AI locates, classical measures |
| Explainability and validation | High | Lower, needs extra evidence | Medium to high |
| Runtime hardware | Light | Often GPU or accelerator | Moderate |
| Adaptability to change | Needs retuning | Retrain with new data | Retrain AI part, keep rules |
| Typical risk | Brittle to variation | Dataset shift, rare class errors | Integration complexity |

**Recommended hybrid patterns**

1. **AI detects, classical measures.** A segmentation network finds a region, then subpixel edge tools or 3D fitting measure it.
2. **Classical pre filter, AI decision.** Geometric alignment and normalisation, then an AI classifier on a normalised crop.
3. **AI anomaly screen plus supervised classifier.** Anomaly detection catches the unknown, a classifier labels known defect types, and unknown anomalies go to human review.
4. **Rules as safety net.** Hard limits (for example maximum dimensions) enforced by classical checks regardless of AI output.

![Flow from image through alignment to AI detection and anomaly screening, then rule based measurement and decision, with human review](images/hybrid-inspection-flow.svg)

[↑ Back to contents](#contents)

---

## 10. Vision system architecture and integration

A working inspection depends as much on how the system is built and connected as on the camera and algorithm. This section covers system types, factory integration, camera interfaces, robust acquisition, computers and cabling.

![Vision station with part sensor, encoder, timing control, light, camera, vision computer, PLC, reject and database](images/system-architecture.svg)

### 10.1 Types of vision system

| Type | What it is | Strengths | Limitations | Choose for |
|---|---|---|---|---|
| **Smart sensor** | Camera, processor, optics and lighting in one pre-calibrated unit (includes 3D smart sensors) | Fastest to deploy, no programming | Fewest features, fixed optics | Simple, repeatable checks; standard 3D height and gap tasks |
| **Smart camera** | Sensor, processor and I/O in a camera sized housing; configured from a PC, runs alone | Compact, low cost, simple result communication | Limited processing; multi camera tasks get awkward | Single view inspections with modest processing |
| **Compact (embedded) vision system** | Industrial embedded processor supporting several cameras, with a built-in GUI on a monitor or touch screen | Multi camera, robust, proven hardware and software combination | Less open than a PC | Standard multi camera stations without custom code |
| **PC based system** | Industrial PC with frame grabbers or network cameras and an imaging library or GUI tool | Most processing power and flexibility; any camera, FPGA and GPU options | Integration effort; operating system and compatibility risk | Demanding, custom, high data rate or AI heavy applications |
| **Application focused system** | Tightly integrated lighting, camera and software for one hard task (shape from shading, hyperspectral sorting, 3D snapshot) | Solves very difficult tasks with low risk | Narrow scope, cost | Shiny surface inspection, material sorting, 3D metrology |

**Online or offline.** Online (real-time) systems inspect at line speed and act immediately: reject a part before value is added, feed measurements back to control the process, or guide a robot downstream. Offline systems record images for later analysis, for example high speed diagnostics or experiments.

**Configuration styles.** Local configuration with a monitor and keyboard; web browser configuration (no software to install, remote access on the network); a PC configuration application that downloads the job to a smart camera; and scripting for sequences and decisions. In-line scripts run once per part with the inspection, while background scripts run independently.

### 10.2 Integration with the factory

| Method | What it carries | Notes |
|---|---|---|
| Digital I/O | Trigger, job selection, pass or fail, direct reject control | Simplest and most deterministic |
| Serial and Ethernet (TCP/IP) | Parameters, tolerances, job changes in; coordinates, results, statistics and error images out | Bidirectional link to the PLC or line controller |
| Industrial Ethernet protocols | Modbus TCP, PROFINET, EtherNet/IP and similar | Often built into vision systems; fieldbuses such as PROFIBUS or DeviceNet usually need gateway modules |
| Robot interfaces | Part position and orientation in robot coordinates | Needs hand eye calibration |
| MES and traceability links | Serial numbers, results, images | Plan data volumes and retention |
| OPC UA | Jobs, recipes, results and system state in a common, vendor neutral model | OPC 40100-1 (2019) defines control, recipes and results for machine vision, and OPC 40100-2 (2024) asset management and condition monitoring. Use it for data, not for hard real-time triggers or rejects |

**Reject timing.** If the reject station is downstream, the decision must follow the part. Use encoder counts or time stamps rather than fixed delays, so rejects stay correct when the conveyor changes speed, stops or restarts (see [10.4](#104-robust-image-acquisition-and-synchronisation)).

### 10.3 Camera interfaces and standards

| Interface | Cable length | Data rate | Frame grabber | Notes |
|---|---|---|---|---|
| GigE Vision, 1 GigE | About 100 m, more with switches or fibre | About 115 MB/s | No | Low cost and widely used; GenICam; power over Ethernet; PTP synchronisation |
| GigE Vision, 2.5, 5 and 10 GigE | Up to about 100 m on suitable copper, more on fibre | About 280, 570 and 1,150 MB/s | No | Same software as 1 GigE; cameras run hotter and CPU load rises |
| GigE Vision, 25 GigE and above | Short copper, or fibre | About 2,900 MB/s at 25 GigE | No, but needs a suitable network card | GigE Vision 3.0 (May 2026) adds optional RDMA streaming (RoCEv2), which writes images to memory with little CPU load. Camera and card must both support it |
| USB3 Vision | About 3 to 5 m (more with active or optical cables) | About 350 to 400 MB/s | No | Simple and fast for short distances; use locking connectors |
| CoaXPress 2.x (CXP-12) | About 30 to 40 m at full speed, longer at lower speeds | About 1,250 MB/s per cable; about 5,000 MB/s with four | Yes | Very fast; low, predictable latency; power and trigger over coax |
| Camera Link HS | About 15 m copper, 300 m fibre | Above about 2,000 MB/s **(2016 figure)** | Yes | Built-in error correction with automatic resend |
| Camera Link | About 7 to 15 m | Up to about 850 MB/s | Yes | Long established, now mainly for existing systems; no CRC data integrity check |
| MIPI CSI-2 (embedded) | Usually well under 1 m | Depends on lanes and processor | No | Lowest cost and size for a camera built into a product; needs driver work for each processor |

Rates are approximate usable figures after protocol overhead. Confirm the camera's real frame rate over the chosen link `[CONFIRM]`. Legacy interfaces (FireWire, analogue, parallel digital) still exist in installed systems but are not recommended for new designs. Broadcast and security interfaces (SDI, HDMI, ONVIF, UVC) lack machine vision features such as asynchronous triggering. Interface choice is usually settled by the required data rate and cable length.

**Data rate check:** `data rate ≈ pixels per frame × bytes per pixel × frames per second` (add the number of cameras sharing a link). Leave headroom.

**Standards to require**

- **GenICam**: a common software interface over all the physical standards above, using an XML description of each device's features. It lets cameras and software from different vendors work together and eases camera replacement.
- **EMVA 1288**: standardised camera performance data (section [4.0.3](#403-comparing-cameras-with-emva-1288)).
- **GigE Vision performance tips:** enable jumbo frames (larger packets mean far fewer packets and much lower CPU load), use high performance or filter drivers rather than the operating system socket stack, use network cards and switches suited to sustained traffic, and use CAT6 cable with screw locking connectors.

### 10.4 Robust image acquisition and synchronisation

Intermittent faults are often caused by acquisition design, not algorithms. Design for things going wrong.

| Risk | Consequence | Mitigation |
|---|---|---|
| Triggers arriving faster than the system can handle, or spurious triggers from electrical noise | Parts pass uninspected, corrupt images, or crashes | Trigger and acquisition counters, double trigger detection, and events reported to the application (trigger, start and end of frame, start and end of transfer) |
| Lost or corrupted data on the link | Defective images processed as if valid | CRC checking per packet with resend (GigE Vision, USB3 Vision, CoaXPress, Camera Link HS); line and pixel count monitoring on Camera Link |
| PC timing latency | Inconsistent trigger, strobe and reject timing | Do timing in the camera, frame grabber or a dedicated timing controller, not in PC software |
| Not knowing which image belongs to which part | Wrong part rejected | Time stamp images with encoder position or a synchronised clock |
| Small FIFO buffers in direct transfer interfaces | Data loss under bus or CPU load | Frame grabbers with onboard memory, or cameras with frame buffers; robust drivers |
| Several cameras needing to capture together | Unrelated images | Hardware triggers, or IEEE 1588 Precision Time Protocol (PTP) in GigE Vision 2.0, which synchronises camera clocks to within about 2 µs and allows scheduled simultaneous software triggers |

![Timing chain from part sensor through exposure, strobe, transfer and processing to the reject signal](images/trigger-timing.svg)

**Direct transfer or frame grabber.** Network and USB cameras send images straight into PC memory and need no extra card. Frame grabbers are required for Camera Link, CoaXPress and Camera Link HS, and add onboard memory, preprocessing and deterministic I/O. Network centric systems can place the PC up to about 100 m away in a clean server room, with Ethernet timing controllers handling triggers, encoders and reject gates.

### 10.5 Vision computers

**Sizing questions**

- Maximum data rate (cameras × image size × frame rate) and memory bandwidth.
- How many images must be held in memory at once, and whether every image must be processed at full rate.
- Whether images must be recorded (disk throughput, RAID level, mirroring).
- Whether the software uses multiple cores and GPUs.
- Required reliability (MTBF), redundancy (power supplies, disks) and environment (temperature, vibration, dust, EMC).
- Product life cycle: component obsolescence and long-term availability of the same PC build.

**Guidance.** Office grade PCs are a false economy for 24/7 inspection. Fanless, compact industrial PCs without internal cables or moving parts now offer enough performance for many tasks; rack mounted systems suit high camera counts or heavy recording. Use solid state disks where possible and choose an operating system version with long-term support (embedded Windows or Linux variants for fixed systems). Real-time operating systems suit hard timing needs.

### 10.6 Cabling

| Consideration | Guidance |
|---|---|
| Moving cameras | Use drag chain (track) grade cables, tested to more than about a million flexes at minimum radius, or robot grade cables that also pass torsion tests. Standard cables fail under continuous flexing |
| Connector security | Use locking connectors (screw locking Ethernet, Camera Link and USB variants, push-pull circular connectors). Plain USB push-fit connectors are a common source of intermittent faults |
| Distance | Stay within the interface limit or use repeaters, active cables or fibre. Fibre also gives electrical isolation and noise immunity |
| Environment | Choose oil resistant, halogen free low smoke, high temperature (PTFE), clean room or silicone free cables as required |
| Routing | Keep data cables away from motor and power cables; respect minimum bend radius; provide strain relief |
| Validation | Buy cables tested to the interface standard, or test them, especially at maximum lengths and data rates |

### 10.7 User control, audit trail and maintenance

- Provide a **reduced operator interface** that shows results and allows only authorised adjustments, separate from the engineering interface.
- Use **user roles and passwords**, and log every change of parameters or jobs with who, what and when. Regulated industries such as pharmaceuticals require this (for example 21 CFR Part 11 in the United States). Some systems centralise audit trails for all vision stations in a factory.
- Plan **spare processing capacity** and a **maintenance process**: lens and window cleaning, lighting checks (LED ageing), reference part checks, calibration verification and controlled software or model updates.
- **Feasibility first.** Run sample evaluations on real good and defective parts before committing. Decide early whether to build in-house (more control and knowledge, needs training and support) or use a turnkey integrator for complex systems.

### 10.8 Regulation and cyber security

This is orientation, not legal advice. Dates were checked in December 2026. Ask a specialist how each rule applies to your system, and check UK rules separately.

| EU rule | Key date | Why it matters to vision systems |
|---|---|---|
| **Machinery Regulation** (EU) 2023/1230 | Replaces the Machinery Directive from 20 January 2027 | Applies to machines that include vision. Covers safety software and protection against tampering |
| **Cyber Resilience Act** (EU) 2024/2847 | Vulnerability and incident reporting since 11 September 2026; most duties from 11 December 2027 | Cameras, vision computers and software sold in the EU are likely to count as products with digital elements |
| **AI Act** (EU) 2024/1689, as amended by (EU) 2026/1744 | High risk duties postponed to 2 December 2027 (stand-alone systems) and 2 August 2028 (AI within regulated products) | Ordinary product inspection is not normally high risk. AI that acts as a safety component, or that monitors and evaluates workers, may be |

**An inspection camera is not a safety device.** Guarding people needs certified safety components and a safety assessment (for example to ISO 13849-1 or IEC 62061), however good the detection is.

**Basic security measures**

- Put vision systems on their own network segment, with no direct internet access. GigE Vision cameras have little or no built-in access control.
- Change default passwords, close unused services, and control remote support access.
- Keep a list of the software components and versions in each system, and agree who supplies security updates and for how long.
- Back up recipes, models and calibration files offline, and test the restore.
- Images can contain people, customer parts or export controlled designs. Agree where they are stored and who can see them, especially with cloud training.

[↑ Back to contents](#contents)

---

## 11. Application guides by material

Each guide lists typical defects, the main challenge, recommended set ups and method choices. Use it as a starting point for a feasibility trial.

### 11.1 Metals and machined parts

For aerospace alloys (aluminium, titanium, nickel superalloys) and their specific defects, see also section [13](#13-sector-guide-aerospace-manufacturing).

**Typical defects.** Scratches, dents, pits, burrs, cracks, porosity (castings), corrosion, machining marks, weld defects (undercut, spatter, porosity, misalignment), dimensional deviation, missing features (holes, threads).

**Main challenge.** Specular reflection, curvature and surface finish variation. A defect visible in one lighting geometry may vanish in another.

| Task | Recommended acquisition | Lighting | Method |
|---|---|---|---|
| Scratches and dents on flat polished metal | Mono (or polarised) area or line scan | Coaxial diffuse, dark field, cross polarised | Classical thresholding or AI segmentation or anomaly detection |
| Curved or shiny parts (bearings, cans, shafts) | Mono, multi view or rotating part | Diffuse dome, multi segment | AI segmentation or classification, classical checks |
| Casting surface (porosity, cracks) | Mono plus dark field, optional 3D | Dark field, photometric stereo | AI segmentation, anomaly detection |
| Machined surface finish and tool marks | Mono, photometric stereo, confocal for roughness | Low angle, directional | Texture analysis, AI |
| Weld seam geometry and defects | Laser line triangulation (blue laser for hot or shiny), plus 2D | Laser line, shield from arc light | 3D rule based measurement plus AI |
| Dimensional gauging (diameter, length, thread) | Mono with telecentric lens | Telecentric backlight | Traditional subpixel edge measurement |
| Hole and feature presence and position | Mono area scan | Backlight or diffuse | Traditional |
| Direct part marks and serial numbers | Mono | Dark field or dome | Deep OCR or DPM code readers |
| Full part geometry against CAD | Structured light, laser scanner | Blue light or laser | 3D registration and GD&T evaluation |
| Hot metal | Short wavelength (blue) with filters, laser triangulation with blue laser | Strong narrow band lighting, filters | Traditional plus 3D |
| Shallow dents on flat polished parts (coin cells, plates) | Mono area scan | Collimated coaxial | Traditional thresholding |
| Few µm surface defects on turned, milled, ground, stamped or galvanised parts | Mono with multi segment dome | Shape from shading (slope, curvature and texture images) | Traditional tools on synthetic images, AI |
| Drawn wire, rod or tube diameter with vibration | Mono with telecentric lens | Collimated backlight | Subpixel edge gauging |
| Thread presence and damage | Mono, telecentric for profile | Backlight for profile, advanced coaxial for flank surface | Traditional, AI |
| Coins, stampings and embossed marks | Mono | Dark field low angle ring | Traditional, OCR |
| Sealant and adhesive beads on housings | Mono, polarising filters; laser profile for bead volume | Polarised or UV fluorescence | Traditional plus 3D |
| Combustion chamber or cavity volume | Fringe projection | Projected blue LED patterns | 3D volume evaluation |

**Pitfalls:** oil films and coolant residue, rust tint variation, fingerprints, tilt variation, tooling shadows, and temperature expansion during measurement.

### 11.2 Plastics, glass and transparent materials

**Typical defects.** Flash, short shots, sink marks, weld lines, bubbles, scratches, cracks, inclusions, warpage, residual stress (birefringence), colour streaks, contamination, missing features.

**Main challenge.** Transparency and low contrast, internal reflections, and surfaces that defeat 3D scanners.

| Task | Recommended acquisition | Lighting | Method |
|---|---|---|---|
| Edge, shape, flash and short shots (opaque or translucent) | Mono area scan | Backlight, diffuse front | Traditional, AI |
| Scratches on clear plastic or glass | Mono, polarised | Dark field | Traditional thresholding, AI |
| Bubbles, inclusions in glass | Mono area or line scan | Dark field, transmitted | Classical blob analysis, AI |
| Residual stress and birefringence | Polarised camera, or mono with crossed polariser pair | Diffuse backlight, polarised | Traditional analysis of fringe patterns |
| Fill level and cap presence in clear containers | Mono area scan | Backlight, IR backlight to ignore label colour | Traditional |
| Contamination, residues, adhesive on plastic | Mono or colour with UV | UV fluorescence, dark field | Traditional, AI |
| Shape of specular or transparent parts | Deflectometry, polarised imaging, matte coating where permitted | Pattern display | Specialist 3D |
| Colour and streaks in moulded parts | Colour area scan | Diffuse, controlled illuminant | ΔE comparison, AI |
| Sorting polymer types | Hyperspectral SWIR or NIR | Broadband | Spectral classification |
| Thickness of transparent layers | Chromatic confocal, specialist optical methods | Sensor specific | Instrument processing |
| Scratches on inner or outer surface of clear parts | Mono with shallow depth of field | Dark field backlight (focus selects the surface) | Traditional |
| Embossed or raised lettering on clear parts | Mono | Dark field backlight | OCR, traditional |
| Scratches and cracks in flat glass or acrylic sheet | Mono line or area scan | Edge injected (transmissive) light | Traditional |
| Edges and dimensions of transparent parts | Mono with telecentric lens | Collimated backlight | Subpixel gauging |
| Paper versus plastic, glass stress | Polarisation camera | Unpolarised or polarised diffuse | Polarisation analysis |
| Inspection through glare on glossy mouldings | Mono or colour with polarising filters | Polarised light, analyser on lens | Traditional, AI |

**Pitfalls:** laser triangulation and structured light often fail on clear and translucent materials (scatter and transmission). Dark plastics can be transparent in NIR, so test wavelengths. Birefringence results depend on viewing angle and polariser alignment.

### 11.3 Textiles, paper and web materials

**Typical defects.** Holes, tears, stains, oil spots, streaks, thread breaks, missing yarn, weaving faults, slubs, wrinkles, thickness variation, colour variation, print defects, coating defects, edge defects, contamination, seams.

**Main challenge.** Speed, width, repeating textures and natural variation across large areas.

| Task | Recommended acquisition | Lighting | Method |
|---|---|---|---|
| Holes, tears, stains on web | Line scan (mono or colour) | Transmitted plus reflected line light | Traditional plus AI |
| Weave faults and textile defects | Line scan colour or mono | Multi angle, bright and dark field | Texture analysis (Gabor, FFT) and anomaly detection |
| Colour variation and shade | Colour line scan, calibrated | Uniform diffuse | ΔE analysis |
| Print and pattern inspection | Colour line scan | Diffuse, with encoder sync | Reference comparison plus AI |
| Coating thickness or uniformity | Line scan with specific wavelength, thickness gauges | Transmitted or reflected | Statistical analysis |
| Fibre identification or contamination | Hyperspectral NIR or SWIR | Broadband | Spectral classification |
| Seam and edge | Line scan or area | Backlit or directional | Traditional geometry plus AI |
| 3D wrinkles and surface relief | Laser triangulation, photometric stereo | Laser line, directional | 3D thresholds |
| Very fast web or low light | TDI or dual line line scan | Focused high intensity line light | Traditional plus AI |
| Wide flat sheets with little installation space | Contact image sensor | Integrated line light | Traditional plus AI |
| Security print and NIR features | Quad linear (RGB plus NIR) line scan | Visible and NIR line light | Reference comparison |
| Colour on uneven or non flat material | 3 chip prism colour line scan | Diffuse line light | ΔE analysis |

**Pitfalls:** web flutter and lateral movement, edge curl, repeating patterns causing false alarms, static electricity and dust on optics, and colour drift between rolls.

### 11.4 Food

**Typical defects.** Foreign material (stone, plastic, glass, wood, insects), colour defects, bruises, mould, shape and size deviation, seal faults, fill level, damaged packaging, labelling errors.

**Main challenge.** Natural variability, wet or reflective surfaces, hygiene constraints, and very high throughput sorting.

| Task | Recommended acquisition | Lighting | Method |
|---|---|---|---|
| Colour and ripeness grading | Colour area or line scan | Diffuse, defined illuminant | Traditional colour analysis plus AI |
| Size and shape grading | Mono or colour, multi view | Backlight or diffuse | Traditional plus AI |
| Surface blemish detection | Colour, multispectral | Diffuse | AI segmentation or classification |
| Bruises, internal quality | NIR or SWIR hyperspectral, multispectral | Broadband, diffuse | Spectral models |
| Foreign material among product | Hyperspectral, colour, plus X-ray where needed | Broadband, UV fluorescence | Spectral classification, AI detection |
| Moisture, sugar, fat content | NIR or hyperspectral | Stable broadband | Chemometrics (PLS) calibrated per product |
| Seal and package integrity | Mono or colour, polarised for film glare | Diffuse, polarised | Traditional plus AI |
| Fill level | Mono, backlight or IR | Backlight | Traditional |
| Sorting with ejection | Line scan or area scan, fast | Strobed or line light | Detection plus tracker plus ejector timing |
| Volume, shape and deformation of portions | Laser triangulation or fringe projection | Laser line or projected pattern | 3D measurement against golden template |
| Surface colour plus subsurface bruising together | Dual sensor RGB plus NIR prism camera | Broadband visible and NIR | Traditional plus AI |
| Organic grading (variable shapes and textures) | Colour area or line scan | Diffuse | Learned classifiers (SVM or deep learning) |
| Moisture and produce sorting | SWIR (InGaAs) | Broadband halogen or SWIR LED | Spectral thresholds or models |

**Pitfalls:** moisture and condensation, washdown (IP69K housings), seasonal variation in raw material, and calibration transfer between hyperspectral systems.

### 11.5 Packaging

**Typical defects.** Missing or misaligned labels, wrong print, illegible codes, cap and closure faults, seal defects, fill level, damaged cartons, wrong product in pack, missing items in multipack, print colour variation.

**Main challenge.** High line speeds, shrink film and foil glare, and curved surfaces.

| Task | Recommended acquisition | Lighting | Method |
|---|---|---|---|
| Label presence, position, skew | Mono or colour area scan | Diffuse, dome for curved | Traditional |
| Text, lot, date codes | Mono or colour | Dark field for ink jet or laser marks, diffuse | Classical OCR/OCV or deep OCR |
| Barcode and 2D codes | Mono | Diffuse, dark field for DPM | Dedicated readers |
| Print defects and colour | Colour line scan | Diffuse, encoder sync | Reference compare plus AI |
| Closure and cap inspection | Mono, multiple views | Dome, backlight | Traditional plus AI |
| Fill level | Mono | Backlight or IR | Traditional |
| Seal integrity in film or foil | Polarised camera, mono | Polarised, diffuse | Traditional plus AI |
| Multipack completeness | Mono or colour | Diffuse | Detection and counting |
| 3D or dimension (carton, pallet) | Active stereo, ToF, structured light | IR projector | 3D measurement |
| Printed foil and wrinkled reflective packs | Mono or colour | Advanced coaxial or dome | Print inspection, AI |
| Blister packs | Mono or colour, polarising filters | Dome or flat dome | Traditional plus AI |
| Black print on multi coloured packs | Mono | IR illumination | OCR/OCV |
| Labels on curved containers | Area scan, several views | Dome or diffuse | Cylindrical de-warp, then OCR or print inspection |
| Text around caps, lids or coins | Area scan | Dark field or diffuse | Polar unwrap, then OCR |
| Print versus master with variable data | Colour line or area scan | Diffuse | Golden template comparison with masks for serial and batch fields |
| Code print quality | Verifier grade camera and lighting | As defined by the standard | Code grading (ISO/IEC 15415 and 15416) |
| Robotic depalletising and box handling | ToF or active stereo | Built-in IR | 3D object detection |

**Pitfalls:** film wrinkles, changing artwork (re programming effort), reflective foil, and label variants. A robust change over process matters.

### 11.6 Electronics

**Typical defects.** Missing, misplaced or wrong components, polarity errors, solder defects (bridges, insufficient solder, tombstoning, lifted leads), cracks, contamination, wire bond faults, damaged connectors, label and marking errors.

**Main challenge.** Fine features, mixed reflectance, dense assemblies and strict false call limits.

| Task | Recommended acquisition | Lighting | Method |
|---|---|---|---|
| Component presence, polarity, position | Mono or colour area scan | Multi angle RGB dome, coaxial | Traditional plus AI |
| Solder joint inspection | Colour with multi angle, 3D for volume | RGB dome, structured light | AI classification plus 3D rule based |
| Solder paste and height inspection | Structured light, laser triangulation | Projected pattern | 3D rule based |
| Connector pins, coplanarity | 3D (laser or structured), telecentric 2D | Backlight, laser | Traditional 3D |
| Text, markings | Mono | Dark field, dome | OCR |
| Wafers, solar cells, silicon | SWIR camera | SWIR illumination | Traditional plus AI |
| Alignment and fiducials | Mono with telecentric | Coaxial | Traditional |
| Micro and fine pitch features | Microscope objectives, high resolution mono | Coaxial, ring | Traditional plus AI |
| Connector pins, bent pins, pin spacing | Mono with telecentric lens | Backlight or focused light on the pins only | Traditional gauging |
| Populated boards with tall components | Mono or colour | Advanced coaxial, multi angle dome | Traditional plus AI |
| Submicron features | UV sensitive camera, UV optics | UV illumination | Traditional |
| Hot spots and thermal faults | LWIR thermal camera | None (passive) or active heating | Thermal thresholds |

**Pitfalls:** high false call rates from natural solder variation, shadowing between tall components, and varying board finishes.

### 11.7 Composites and carbon fibre

**Typical defects.** Fibre misorientation, wrinkles, gaps and overlaps between tapes or plies, twisted tows, foreign object debris (FOD), missing plies, resin starvation or pooling, voids, porosity, delaminations, surface scratches, dry fibre, and cure defects.

**Main challenge.** Carbon fibre is dark, absorbs light, and has strongly anisotropic reflection (appearance changes with fibre direction and viewing or lighting angle). Many defects are subsurface, which pure optical imaging cannot see.

| Task | Recommended acquisition | Lighting | Method |
|---|---|---|---|
| Fibre orientation and ply direction | Monochrome or polarised area or line scan | Directional low angle, aligned or rotated light, polarisation | Texture and orientation analysis (structure tensor, Gabor), AI |
| Gaps, overlaps and tow edges (AFP and ATL) | Laser line triangulation, line scan | Laser line, directional | 3D rule based measurement plus AI segmentation |
| Wrinkles and surface waviness | Structured light, laser scanner | Blue light, laser | 3D deviation from reference |
| FOD (foreign objects) | Colour or multispectral, line scan | Multi angle, UV fluorescence for some contaminants | AI detection, classical blob analysis |
| Dry spots and resin distribution | Colour or NIR, polarised | Diffuse, polarised | AI segmentation, anomaly detection |
| Surface defects after cure (scratches, pits) | Mono, polarised | Dark field, diffuse dome | AI segmentation |
| Weave pattern defects (woven fabrics) | Line scan or area scan | Multi angle | Frequency domain and anomaly detection |
| Subsurface delamination or voids | Active thermography, ultrasound, X-ray (not conventional vision) | Flash or lock in heating | Thermal image processing plus AI |
| Dimensional geometry of cured parts | Structured light, laser scanner, photogrammetry | Blue light | 3D registration to CAD |
| Weave and fibre orientation checks with a single camera | Polarisation camera | Unpolarised diffuse or directional | Polarisation angle (AoLP) analysis, AI |
| Surface topography of cured glossy panels | Shape from shading or deflectometry | Multi segment dome or pattern display | Classical tools on slope and curvature images |

**Pitfalls:** angle dependent appearance means set ups must control geometry tightly. Dark surfaces need strong lighting. Visible and NIR hyperspectral signal is weak. Optical methods see surface only, so combine with NDT (section [14](#14-non-destructive-testing-ndt-technologies)) where integrity is critical. For aerospace composites, see also sections [13.2](#132-defect-types-and-how-to-detect-them), [13.3](#133-primary-aerospace-use-cases) and [13.7](#137-recommended-starting-configurations).

[↑ Back to contents](#contents)

---

## 12. Application guides by task

### 12.1 Surface and cosmetic inspection

| Question | Guidance |
|---|---|
| What contrast mechanism does the defect have? | Choose lighting to make it bright on dark or dark on bright (see section [5](#5-lighting-and-optics-guidance)). Scratches favour dark field. Stains favour bright field or colour. Relief favours photometric stereo or 3D |
| Is appearance consistent? | Yes: traditional thresholds or template comparison. No: AI segmentation or anomaly detection |
| Few defect samples? | Anomaly detection first, collect real defects, then move to supervised |
| Need size or area limits? | Segmentation, then measure area, length, width, calibrated to millimetres |
| Moving web or large surface? | Line scan, with encoder |
| Mixed finishes? | Multi lighting captures (multi shot) or polarised imaging |

### 12.2 Dimensional measurement and CMM style tasks

"CMM style" means non contact coordinate measurement of features, form and position against CAD and tolerances.

| Approach | Typical use | Strengths | Limits |
|---|---|---|---|
| **2D telecentric imaging with backlight** | Diameters, lengths, profiles, silhouette features of small to medium parts | Highest 2D repeatability, simple, fast | 2D only, silhouette view, depth not measured |
| **Optical vision measuring machine (multi axis stage plus camera)** | Small precision parts, PCBs, micro features | Traceable, flexible, auto focus for height | Limited volume, speed |
| **Structured light or fringe projection scanner** | Free form surfaces, whole part comparison to CAD, flatness, warpage | Dense data, fast capture | Shiny or dark surfaces need care, occlusions |
| **Laser line scanner (on CMM arm, robot or gantry)** | Larger parts, inline or offline | Flexible, fast over large areas | Accuracy depends on positioning system |
| **Multi sensor CMM (tactile plus optical)** | Parts with mixed requirements | Combines accuracy of touch probe with speed of optics | Cost, programming complexity |
| **Photogrammetry with coded targets** | Very large structures | Large volume, flexible | Needs targets, calibration discipline |
| **Chromatic confocal and focus variation** | Roughness, step height, micro geometry, thin layers | Micro level resolution | Small area, slow |

**Key requirements for credible metrology**

- **Traceable calibration** to artefacts with documented uncertainty. Relevant standards include the ISO 10360 series (acceptance and reverification of CMMs, including parts for optical distance sensors and imaging probing systems) and ISO 10360-13:2021, which covers optical 3D coordinate measuring systems such as structured light scanners. VDI/VDE 2634 parts 2 and 3, still quoted on many datasheets, have been withdrawn, with ISO 10360-13 recommended in their place. Figures from the two are not directly comparable. `[CONFIRM]` which apply to your customers.
- **Measurement system analysis.** Perform gauge repeatability and reproducibility (Gauge R&R) and report measurement uncertainty. A common guideline is that measurement uncertainty should be a small fraction of the tolerance (for example one tenth to one fifth). `[CONFIRM]` customer specific rules. For Gauge R&R, the usual automotive guideline is: under 10% of tolerance is acceptable, 10 to 30% may be acceptable depending on the application, and over 30% is not. The number of distinct categories should be 5 or more.
- **Temperature control** and thermal compensation. Parts and metrology frames expand with temperature.
- **Fixturing and datum definition** consistent with the drawing, evaluated against **GD&T** (ISO 1101 or ASME Y14.5).
- **Surface preparation** (matte spray, targets) where needed, with documented effect on measurement.
- **Software.** Point cloud registration (best fit, datum based), feature fitting (planes, cylinders, spheres), deviation maps, and reporting.

**Uncertainty budget: worked example.** A camera measures a 100 mm aluminium part with a tolerance of ±0.05 mm.

| Source | Standard uncertainty |
|---|---|
| Repeatability | 0.003 mm |
| Calibration artefact | 0.002 mm |
| Temperature (±2 °C, not compensated) | 0.003 mm |
| Edge position change with lighting and surface | 0.003 mm |
| **Combined** (square root of the sum of squares) | **0.0056 mm** |
| **Expanded, k = 2** (about 95% confidence) | **0.011 mm** |

The expanded uncertainty is about 11% of the 0.1 mm tolerance band. Repeatability alone would have suggested about half that. A Gauge R&R study does not reveal a constant offset, so check against a calibrated artefact as well.

**Deciding pass or fail near the limit.** A reading just inside the limit may belong to a part that is just outside. ISO 14253-1 gives decision rules: to prove conformity, shrink the acceptance limits by a **guard band** based on the uncertainty. In the example, using the full 0.011 mm means accepting only readings within ±0.039 mm. Agree the rule with the customer before the trial.

**Accuracy versus repeatability versus resolution.** Resolution is the smallest increment displayed. Repeatability is the scatter of repeated measurements. Accuracy (trueness) is the closeness to the true value. A system can have fine resolution but poor accuracy.

![Four targets showing combinations of accurate and repeatable measurements](images/accuracy-and-repeatability.svg)

**Practical rules for 2D and 3D gauging**

- **Image quality and resolution matter as much as the algorithm.** Subpixel tools only deliver precise, repeatable results with a suitable lens and the right lighting, usually a collimated backlight for silhouettes.
- **Use telecentric optics when part distance varies.** With a standard lens, apparent size changes with distance, so a vibrating wire or a part sitting at different heights measures differently. A telecentric lens keeps magnification constant. Its front aperture must be at least as large as the field of view, which limits the part size.
- **Control vibration and part location.** Machine vibration and part position errors directly add measurement error. Fixture the part, or locate it in the image and reference all measurements to it.
- **Choose low distortion optics** rather than relying on software correction, which cannot account for part depth.
- **Use 3D when 2D cannot see the feature.** For example, 2D imaging can measure a diameter but not a dent in the surface; a 3D method measures both in one set-up. Phase shifting fringe projection gives height resolution that typically exceeds the lateral resolution by ten times or more (section [4.7.1](#471-structured-light-fringe-projection)).
- **Calibrate in real units** (2D calibration for planar measurements, 3D calibration for point clouds) and verify calibration regularly.

### 12.3 Stereo vision and depth data

| Need | Recommended depth technology | Notes |
|---|---|---|
| Robot bin picking, random parts | Structured light or active stereo, plus AI pose estimation | Check part reflectivity and occlusions |
| Pallet, parcel, volume dimensioning | ToF, active stereo | Accuracy to centimetre or millimetre depending on need |
| Large outdoor or sunlit scene | Passive stereo, LiDAR | IR active methods suffer in sunlight |
| Gap and flush, assembly alignment | Structured light, laser triangulation | Needs fixturing and calibration |
| Flatness and warpage | Structured light, laser scanner, deflectometry for gloss | Reference plane definition critical |
| Inline height and thickness on conveyor | Laser line triangulation | Encoder synchronised |
| Fine relief on small parts | Photometric stereo, confocal | Controlled lighting |
| Weld or seam tracking | Laser line sensors | Shield from arc and spatter |

**Working with depth data**

- Treat depth maps as images (apply filtering, hole filling, plane removal) and as point clouds (registration, segmentation, fitting).
- Handle **invalid pixels** (shadows, saturation, reflection) explicitly.
- **Fuse 2D and 3D**. Colour or monochrome for appearance, depth for geometry. Many defects need both.
- **Calibrate** camera to robot (hand eye) before using depth for guidance.
- **AI with depth.** Use depth as an extra channel or as point cloud networks for segmentation and pose estimation. Check that training data includes representative noise.

### 12.4 Tracking

| Scenario | Recommended approach |
|---|---|
| Parts on a conveyor with encoder | Detect once, then track by encoder position. Trigger rejects with PLC timing |
| Counting items, random flow | Detection plus tracker (association with motion model), global shutter, strobed light |
| Linking inspection stations | Unique ID (serial, code) or position and timing. Confirm handover |
| Robot picking from moving conveyor | Detection plus pose, tracker, robot conveyor tracking |
| Marker based 3D tracking | Retroreflective or coded markers with multiple cameras |
| Overlapping or touching objects | Instance segmentation plus tracker |
| Operator or safety zone monitoring | 3D sensors (ToF or stereo) with certified safety systems where required |

**Key design points.** Frame rate must exceed what is needed to resolve the maximum displacement between frames. Latency from capture to action must be bounded and measured. Maintain a measured timing budget for trigger, exposure, transfer, processing and actuation.

**Further techniques**

- **Moving region of interest.** Some cameras can reposition their ROI dynamically, following an object at a much higher frame rate than full frame readout allows.
- **Time stamps.** Stamp each image with encoder position or a synchronised clock so downstream rejects and multi station data stay matched to the right part.
- **Multi camera synchronisation.** IEEE 1588 PTP (GigE Vision 2.0) aligns camera clocks to within about 2 µs, so cameras can capture simultaneously on a scheduled software trigger without trigger wiring (section [10.4](#104-robust-image-acquisition-and-synchronisation)).
- **Bulk flow.** Block matching optical flow estimates the movement of bulk material on conveyors without tracking individual items.

### 12.5 Anomaly detection across materials and colours

| Condition | Guidance |
|---|---|
| Single material, consistent geometry | Unsupervised anomaly detection works well (for example machined metal, moulded plastic, coated sheet) |
| Multiple variants or colours | Train per variant or normalise by reference. Include colour variants in the "normal" set |
| Repeating textures (textile, carbon fibre weave) | Frequency domain or patch based methods, with sufficient normal samples |
| Natural variation (food, wood, leather) | Supervised classification or segmentation is often more reliable than pure anomaly detection |
| Colour deviation | Calibrated colour measurement (ΔE) and statistical process control, supported by AI for pattern defects |
| Subtle defects relative to normal variation | Improve acquisition (lighting, resolution, polarisation, 3D), because algorithms cannot recover missing signal |
| Rare, safety critical defects | Combine anomaly detection, rule based checks and human review |

**Setting thresholds.** Use validation data that includes real defects. Report image level and pixel level performance. Review the cost of a false reject against the cost of an escape, and set the operating point accordingly.

### 12.6 Colour inspection

| Requirement | Approach |
|---|---|
| Visual match to a master | Calibrated colour camera, controlled lighting, ΔE (preferably CIEDE2000) against reference with tolerance |
| Colour coded parts | Colour thresholds or classification, robust lighting |
| Print colour registration and density | Colour line scan, reference compare, specialised print inspection tools |
| Metallic, pearlescent and gloss finishes | Multi angle measurement instruments (spectrophotometers), because appearance changes with angle. Cameras alone are limited |
| Critical colour accuracy (brand colour) | Use a spectrophotometer as a reference and a camera for spatial uniformity |
| Colour measurement with precise edges | 3 chip prism camera with co-site aligned sensors and a colour corrected lens, avoiding Bayer interpolation artefacts |
| Stable colour over time | Current controlled white LED lighting with a known spectrum, periodic white reference and colour chart checks, compensation for LED ageing |
| Only a colour difference matters | Monochrome camera with coloured light or filter chosen so the target colour is bright and its complement dark |

### 12.7 Process diagnostics and high speed events

| Need | Approach |
|---|---|
| Find the cause of intermittent jams, misfeeds or breakage | High speed camera with ring buffer recording, triggered by the fault signal, so footage before and after the event is kept |
| No convenient trigger signal | Image content trigger: recording starts when a defined region changes in brightness or shows movement |
| Long sequences at moderate speed | Online recorder streaming to PC memory or disk |
| Very high frame rates | Offline recorder with in-camera memory (shorter sequences) |
| Light for very short exposures | High power or overdriven strobed LED lighting synchronised to the camera |
| Fluid or particle motion | Paired strobe pulses at a set interval with optical flow analysis (particle image velocimetry) |

Frame rates for diagnostics are typically 10 to 100 times faster than one image per machine cycle, often a few thousand frames per second.

[↑ Back to contents](#contents)

---

## 13. Sector guide: aerospace manufacturing

In aerospace manufacturing, machine vision is used mainly for four jobs: high precision **surface defect detection**, **dimensional metrology**, **composite layup verification** and **assembly completeness**, with **part traceability** running through all of them. Components work under high and cyclic stress, defects can be safety critical, and every result must be traceable to a serial number, so automated optical inspection (AOI) and 3D scanning are used to approach zero escapes and to build a complete digital record.

Two principles shape every aerospace application:

1. **Vision supports, and does not replace, qualified non-destructive testing (NDT).** Cameras see surfaces. Subsurface flaws (internal porosity, lack of fusion, delamination, voids) need ultrasound, radiography or CT, eddy current or thermography, carried out under the relevant NDT qualification and accreditation. Section [14](#14-non-destructive-testing-ndt-technologies) explains how to choose between them.
2. **The system's role decides the validation effort.** An inspection *aid* that flags candidates for a certified inspector needs far less evidence than a system that *accepts* parts on its own (section [13.5](#135-quality-standards-certification-and-validation)).

### 13.1 Aerospace materials and how they image

| Material or finish | Typical parts | Imaging behaviour | Recommended starting point |
|---|---|---|---|
| Machined aluminium alloys | Ribs, frames, brackets, skins | Bright, highly specular, directional tool marks; reflections change with part angle | Dome or flat dome, coaxial for flat faces, polarising filters, shape from shading for µm relief |
| Titanium alloys | Fittings, fasteners, engine parts, landing gear components | Grey, specular, directional machining marks; weld heat tint colours indicate oxidation | Dome and dark field; calibrated colour imaging for weld discolouration checks |
| Nickel superalloys | Turbine blades, vanes, discs, casings | Very reflective, complex 3D shapes, often coated; bright and dark areas in one view | HDR cameras or multi exposure, photometric stereo, blue light structured light, robot presentation |
| High strength steels | Landing gear, actuators | Machined and often plated or painted; magnetic | Dome lighting for surfaces; magnetic particle inspection for cracks |
| Carbon fibre composites (CFRP) | Skins, spars, stringers, panels | Dark, light absorbing, appearance changes with fibre direction | See [11.7](#117-composites-and-carbon-fibre): low angle lighting, polarisation, laser profiling, thermography |
| Coatings and treatments | Thermal barrier coatings (TBC), paints, primers, anodising, plating | Matte ceramic (TBC), glossy paint, subtle colour for anodise | Calibrated colour and gloss imaging for coverage; thickness needs other sensors (13.2) |

**Temperature matters for measurement.** Approximate thermal expansion coefficients are about 23 µm/m per °C for aluminium, about 9 for titanium alloys and about 13 for nickel superalloys, while CFRP is near zero along the fibres `[CONFIRM]` for the specific alloys and layups. A 1 m aluminium part grows by about 46 µm for a 2 °C change, which can exceed a tight tolerance. Control temperature or compensate for it.

### 13.2 Defect types and how to detect them

| Defect class | Examples | Typical parts | Recommended imaging | Method | Limits and notes |
|---|---|---|---|---|---|
| **Surface and cosmetic anomalies** | Scratches, dents, tool marks, burrs, corrosion, oxidation | Machined aluminium, titanium and nickel alloy parts | Dome or dark field lighting, polarisation, shape from shading or photometric stereo for shallow relief; colour for corrosion and oxidation; backlight or 3D for burrs on hole edges | AI segmentation to find candidates, classical tools to measure size against limits | Glare and part angle cause false calls; present parts repeatably, often by robot |
| **Micro cracks and fatigue flaws** | Hairline stress cracks on turbine blades, landing gear components, engine housings | Rotating and structural parts | Camera based evaluation of **fluorescent penetrant inspection (FPI)** indications under UV-A in a darkened booth; magnetic particle inspection on ferrous parts | Indication detection and measurement, with an inspector dispositioning results | Tight cracks are often below optical resolution unless penetrant or magnetic particles reveal them. UV-A level, ambient visible light and dye fade must meet the penetrant standard (13.5) |
| **Welding and joining defects** | Porosity, undercut, incomplete fusion, spatter, seam misalignment in laser, electron beam and friction stir welds | Engine casings, ducts, structures, tanks | Laser line profiling for bead width, height, undercut and misalignment; HDR cameras for in-process monitoring of the melt pool; calibrated colour for titanium heat tint; 3D for friction stir weld flash, grooves and exit holes | 3D rule based checks plus AI for surface pore and spatter detection | Internal porosity and lack of fusion are subsurface: they need radiography, CT or ultrasound |
| **Composite material flaws** | Fibre misalignment, wrinkles, bridging, gaps and overlaps, twisted tows, voids, delamination, foreign object debris (FOD) | Automated fibre placement (AFP) and tape laying, hand layup | Laser line profilers on or behind the AFP head, line scan cameras, polarisation for fibre angle, in-process thermal imaging for FOD and laydown anomalies | 3D measurement of gaps, overlaps and bridging against tolerance; AI segmentation for FOD and wrinkles | Voids and delamination are subsurface: ultrasound or thermography after cure |
| **Coating and surface treatment issues** | Uneven TBC, spallation, paint thickness variation, blistering, missing anodising | Turbine parts, external surfaces, structural parts | Colour and monochrome imaging for coverage, spallation and masking errors; low angle light or 3D for blisters; thermography for TBC disbond | Coverage maps against CAD masking zones; classical and AI defect detection | Cameras do not measure coating thickness directly: use eddy current, ultrasound, terahertz or other gauges. Clear anodise can be very hard to see; trial spectral, polarisation or conductivity methods `[CONFIRM]` |

### 13.3 Primary aerospace use cases

| Use case | What is checked | Recommended technology | Lighting and optics | Method | Key considerations |
|---|---|---|---|---|---|
| **Dimensional metrology and GD&T** | Hole diameter and position, countersink depth and angle, airfoil profiles, leading edge shape, flatness, edge of part | Blue light structured light scanners, laser triangulation, telecentric 2D gauging for small parts and silhouettes, robot mounted scanners tracked by laser trackers or photogrammetry for large parts | Blue light or blue laser for shiny metal; telecentric backlight for profiles | 3D registration to CAD, GD&T evaluation, report in QIF or the customer format | Micrometre level results are realistic only over small fields (fringe projection, confocal, telecentric 2D). Large structures are typically measured to tens of µm or worse. Prove capability with measurement uncertainty and Gauge R&R (12.2) |
| **Fastener and rivet inspection** | Head flushness or protrusion, head height, collar presence, gaps, countersink quality, missing or wrong fasteners | 3D laser profilers (handheld, on end effectors or robots), multi angle 2D cameras | Laser line; multi angle diffuse lighting for collars and presence | 3D rule based flushness and gap measurement; AI detection for missing or wrong parts | Thousands of fasteners per assembly: automate positioning and link every result to fastener location in the CAD model |
| **Composite layup verification** | Ply by ply tow placement, gaps and overlaps, orientation, ply boundaries, FOD before cure | High resolution line scan cameras, laser profilers on the AFP head, polarisation cameras for fibre angle, thermal cameras; laser projectors to show ply boundaries | Low angle directional and polarised light; laser line | AI segmentation and 3D measurement, results mapped onto the ply model | Inspection time can dominate AFP cycle time, so inspect in process where possible. Laser projectors guide layup but do not inspect by themselves. Keep a per ply record |
| **Turbine blade and engine inspection** | Cooling hole presence, position, size and blockage; leading edge geometry; blade tip geometry and clearance; coating condition | HDR cameras, photometric stereo, structured light, robotic part handling; backlit or thermal flow tests for cooling holes; CT for internal passages | Multi exposure or HDR on mixed bright and dark surfaces; blue light 3D | Hole detection and measurement against CAD; 3D profile comparison | Many views per blade, so robot presentation is common. Tip clearance on assembled engines is usually measured with dedicated probes rather than cameras |
| **Assembly and FOD verification** | Wire harness routing and clamps, connector mating, seal and gasket placement, presence of all parts, no loose tools or debris in closed structures | 2D area scan cameras, deep learning object detection, borescope and videoscope cameras for enclosed areas, 3D for clearances | Diffuse lighting; integrated lighting in borescopes | AI detection compared with an expected assembly configuration; image records before close-up | Supports an AS9146 FOD prevention programme. Keep timestamped images of every closed volume as evidence |
| **Part traceability (OCR and DPM)** | Data Matrix codes and laser etched serial numbers on curved or reflective metal | Direct part mark (DPM) readers and verifiers, deep learning OCR for etched text | Dome or diffuse lighting for laser and etched marks; low angle dark field for dot peen | Decode, verify mark quality, validate content against the MES record | Mark quality per AS9132 or EN 9132 (dot peen, laser, electrochemical etch); symbology per ISO/IEC 16022 |
| **Automated FPI evaluation** | Crack like and rounded penetrant indications | UV-A LED lighting with cameras sensitive to the dye emission, filters to remove UV and stray visible light | Darkened booth, controlled UV-A irradiance | Indication detection, sizing and mapping; inspector disposition | Penetrant process and lighting must comply with the applicable standard and Nadcap accredited procedure; validate detection with probability of detection studies |

### 13.4 Key technical challenges and how to address them

| Challenge | Effect | Mitigations |
|---|---|---|
| **Reflective surfaces** (machined titanium, polished alloys) | Glare hides defects; appearance changes with angle | Diffuse dome or flat dome lighting, coaxial on flat faces, polarising filters or polarisation cameras, photometric stereo or shape from shading, HDR capture, blue light 3D; avoid matte spray on flight parts unless approved |
| **Complex and large geometries** (fuselage sections, wings, engine casings) | Fixed cameras cannot see all surfaces; long scans accumulate error | Robot mounted 3D sensors with offline path planning from CAD, external tracking (laser tracker or photogrammetry) to tie scans together, turntables for rotationally symmetric parts, borescopes for internal features |
| **Mixed brightness** (shiny metal next to dark coatings or holes) | Saturated or underexposed regions | HDR modes, multiple exposures or lighting sequences, per region exposure |
| **Rare, small, safety critical defects** | Few real defect images for AI training | Seeded defect reference parts, realistic synthetic defects, anomaly detection on good parts, conservative thresholds with human review |
| **Low volume, high mix production** | Too many variants to tune by hand | CAD driven (model based definition) inspection programmes, recipe management per part number, reusable inspection templates |
| **Thermal and dimensional stability** | Measurement error from temperature and fixturing | Temperature controlled metrology areas, thermal compensation, kinematic fixtures, frequent calibration checks |
| **Certification and validation** | Long qualification, change control on every software update | Deterministic rule based acceptance logic, explainable AI used to find candidates, frozen and versioned models, documented revalidation (13.5) |
| **Data volume and traceability** | Large image and point cloud archives linked to serial numbers | Structured data model, MES and QIF integration, defined retention periods `[CONFIRM]` contractual requirements |

### 13.5 Quality standards, certification and validation

**Standards and programmes commonly involved** (check which apply under each customer contract, and their current editions `[CONFIRM]`):

| Standard or programme | What it covers | Relevance to vision |
|---|---|---|
| AS9100 / EN 9100, moving to IA9100 | Aerospace quality management system. IA9100:2026 was published in December 2026 as the successor to AS9100; the transition plan is expected in 2027 | Control of monitoring and measuring resources, including software used for product acceptance; FOD prevention provisions. Work to the edition in your contract until the transition is confirmed |
| AS9102 / EN 9102 | First article inspection (FAI) | Vision and 3D results can provide FAI measurement evidence when the method is validated |
| AS9145 | Advanced product quality planning and production part approval (APQP/PPAP) | Measurement system analysis and process capability evidence |
| AS9132 / EN 9132 | Data Matrix quality requirements for metallic part marking (dot peen, laser, electrochemical etch) | Marking verification and validation for DPM reading |
| ISO/IEC 16022 and ISO/IEC 29158:2025 | Data Matrix symbology; DPM quality grading | Code reading and grading |
| AS9146 and NAS 412 | FOD prevention programme requirements and guidance | Vision based FOD and closure checks as programme controls |
| Nadcap (administered by PRI) | Industry accreditation of special processes such as NDT, welding, heat and chemical treatment, coatings and composites | A vision system used inside an accredited process (for example FPI evaluation) falls under that process's procedures and audits |
| ASTM E1417 and ASTM E3022 | Liquid penetrant practice; requirements for UV-A LED lamps | E1417 requires UV-A irradiance of at least 1,000 µW/cm² at the examination surface and limits ambient visible light; E3022 covers LED UV-A lamps `[CONFIRM]` current editions |
| NAS 410 / EN 4179 | Qualification and certification of NDT personnel | Who may interpret or accept NDT results |
| AWS D17.1 | Fusion welding for aerospace applications | Weld acceptance criteria, including visual criteria `[CONFIRM]` applicability |
| ISO 10360 series, including ISO 10360-13:2021 | Acceptance and verification of CMMs and optical 3D systems | Proving optical metrology performance (see [12.2](#122-dimensional-measurement-and-cmm-style-tasks) on VDI/VDE 2634) |
| ISO 23952 (QIF) | Quality Information Framework for metrology data exchange | Linking measurements to model based definitions and the digital thread |
| MIL-HDBK-1823A | Reliability assessment of NDE systems (probability of detection) | Method for demonstrating detection capability, for example a90/95 flaw size |

Customer and prime contractor specifications often add their own requirements `[CONFIRM]` per customer.

**Validation approach for aerospace vision systems**

1. **Define the role** in the quality plan: process monitor, inspection aid with human disposition, or acceptance authority. Acceptance authority needs the strongest evidence.
2. **Define acceptance criteria from the controlling documents** (drawing, specification, NDT procedure), not from what the system can easily detect.
3. **Demonstrate detection capability** with probability of detection (POD) studies on seeded defect or reference parts, reporting the smallest flaw size reliably detected (for example a90/95). Report false call rates in production terms. A quick demonstration at one flaw size needs 29 detections out of 29 independent flaws to show 90% POD with 95% confidence; a single miss raises the number to 46 (section [18.2](#182-acceptance-criteria-and-validation)).
4. **Demonstrate measurement capability** with uncertainty budgets and Gauge R&R against traceable artefacts.
5. **Keep acceptance logic deterministic and explainable.** A common pattern: AI finds candidate defects, classical tools measure them, and documented rules or an authorised inspector decide. Store the images and heatmaps behind every decision.
6. **Control configuration.** Version the software, models, recipes, lighting settings and calibration. Any change triggers documented impact assessment and revalidation before release.
7. **Record everything for traceability:** part and serial number, operation, images or point clouds, results, system and model version, calibration status, operator and time.

![Probability of detection curve with a 95% confidence bound, marking a90 and a90/95](images/pod-curve.svg)

### 13.6 Scoping questions for aerospace projects

- **Component type:** turbine blades and vanes, composite panels or AFP layup, fasteners and riveted joints, machined parts, welded structures, harness assemblies.
- **Inspection stage:** in-process control (for example per ply or per weld pass) or final quality assurance and acceptance.
- **Primary goal:** surface defect detection, 3D measurement and GD&T, assembly and FOD verification, or traceability.
- **Material and finish:** alloy, machining process, coating or treatment, reflectivity.
- **Size and access:** part dimensions, internal features, robot or turntable availability.
- **Acceptance criteria:** controlling drawing, specification or NDT procedure; smallest defect or tolerance; required POD or measurement uncertainty.
- **Role and certification:** inspection aid or acceptance authority; Nadcap scope; customer approvals needed.
- **Data:** traceability requirements, MES and QIF integration, image retention period.
- **Throughput:** parts or features per shift, takt time, high mix recipe changes.

### 13.7 Recommended starting configurations

These are first pass suggestions for feasibility trials, not final designs.

| Component and goal | Stage | Acquisition | Lighting and optics | Software | Notes |
|---|---|---|---|---|---|
| Turbine blade surfaces and cooling holes | Final QA | Monochrome HDR camera on a robot, blue light structured light scanner for geometry | Multi segment dome for photometric stereo; backlight or thermal flow test for holes | Photometric stereo plus AI candidate detection, classical measurement, 3D comparison to CAD | Many views per blade; validate with seeded defect blades |
| Composite AFP layup | In-process, per ply | Laser line profilers on the head plus line scan camera; optional thermal camera | Laser line, low angle and polarised light | 3D gap, overlap and bridging measurement; AI for FOD and wrinkles; results mapped to the ply model | Inspection time adds to cycle time; plan for in-process measurement |
| Fastener flushness on skins | Assembly | 3D laser profiler on an end effector or handheld | Laser line | Rule based flushness and gap measurement per fastener ID | Integrate with the fastener map in CAD |
| Machined aluminium or titanium parts | Final QA | Monochrome area scan plus telecentric gauging for small features | Dome, polarising filters, shape from shading for shallow defects | AI segmentation plus classical gauging | Control temperature for dimensional checks |
| Laser, EB or friction stir welds | In-process and final | Laser profiler for seam geometry; HDR camera for process monitoring | Laser line with band pass filter; shielding from the arc or process light | 3D rule based checks, colour check for titanium heat tint | Pair with radiography or ultrasound for internal flaws |
| Harness, seal and FOD checks | Assembly, before closure | 2D area scan cameras, borescopes for enclosed areas | Diffuse, integrated borescope light | Deep learning detection against the expected configuration | Archive closure images as FOD evidence |
| Serial numbers and Data Matrix marks | Throughout | DPM reader or verifier, area scan for OCR | Dome for laser marks, dark field for dot peen | DPM decoding and grading, deep OCR, MES validation | Check mark quality to AS9132 at the marking station |
| FPI indication evaluation | NDT | Camera matched to the dye emission | UV-A LED in a darkened booth, filters | Indication detection with inspector disposition | Must sit inside the accredited penetrant procedure |

[↑ Back to contents](#contents)

---

## 14. Non-destructive testing (NDT) technologies

Machine vision sees surfaces. Non-destructive testing (NDT) uses electromagnetic fields, sound, radiation, heat and vibration to find what a camera cannot: cracks too tight to image, damage under paint, and flaws inside the part. This section covers the main NDT technologies, when to choose each one, and how to combine them with vision and AI.

**Status of the content.** This section is generic guidance based on published standards and general NDT practice. It names no products or suppliers. Ratings are engineering judgement for a first shortlist, and points that still need checking carry `[CONFIRM]`.

Jump to: [Choosing a method](#141-choosing-an-ndt-method) · [Principles and detection zones](#142-principles-and-detection-zones) · [Technologies](#143-technology-profiles) · [Materials and coatings](#144-materials-coatings-and-access) · [Comparison matrix](#145-ndt-comparison-matrix) · [With vision and AI](#146-combining-ndt-with-machine-vision-and-ai) · [Emerging](#147-emerging-ndt-technologies) · [Standards and safety](#148-ndt-standards-qualification-and-safety) · [Scoping and pitfalls](#149-ndt-scoping-questions-and-pitfalls)

### 14.1 Choosing an NDT method

Three questions remove most of the options:

1. **Where is the flaw?** Open to the surface, just below it, or deep inside.
2. **What is the material?** Electrically conductive, ferromagnetic, composite, coarse-grained.
3. **What is in the way?** Coating, geometry, or access from one side only.

```mermaid
%%{init: {"theme": "base", "themeVariables": {"fontFamily": "Arial, Helvetica, sans-serif", "fontSize": "14px", "lineColor": "#9aa3ad", "textColor": "#191919", "primaryColor": "#e8f1fc", "primaryTextColor": "#191919", "primaryBorderColor": "#257de0", "edgeLabelBackground": "#ffffff", "clusterBkg": "#ffffff"}, "flowchart": {"padding": 18, "nodeSpacing": 28, "rankSpacing": 55, "wrappingWidth": 220}}}%%
flowchart LR
  S(["Where is<br/>the flaw?"]):::q
  S -->|"Surface shape:<br/>pits, scores, wear, dents"| V["Optical 3D or<br/>measuring borescope<br/>(4.7, 14.3.1)"]:::ans
  S -->|"Surface-breaking<br/>crack"| A{"Coating<br/>present?"}:::q
  A -->|"No, or it can<br/>be stripped"| A1["Penetrant (any<br/>non-porous material)<br/>or magnetic particle<br/>(ferromagnetic only)"]:::ans
  A -->|"Yes, must stay"| A2["Eddy current array<br/>or ACFM<br/>(conductive metals)"]:::ans
  S -->|"Just below<br/>the surface"| N["Eddy current at low<br/>frequency, or dual array<br/>ultrasonics"]:::ans
  S -->|"Deep inside"| D{"What<br/>material?"}:::q
  D -->|"Metal"| D1["Phased array / TFM<br/>ultrasonics; CT or<br/>radiography for voids"]:::ans
  D -->|"Composite or<br/>bonded joint"| D2["Ultrasonics,<br/>thermography or<br/>shearography"]:::ans
  S -->|"Unknown: is the whole<br/>part sound?"| R["Resonance testing<br/>(screening only)"]:::ans
  classDef ans fill:#e8f1fc,stroke:#257de0,stroke-width:1.5px,color:#191919
  classDef q fill:#ffffff,stroke:#5f666e,stroke-width:1.5px,color:#191919
  linkStyle default stroke:#9aa3ad,stroke-width:2px
```

<details>
<summary>Text version</summary>

```text
START: Where is the flaw?
│
├─ Surface shape (pits, scores, wear, dents)? ► Optical 3D or measuring borescope (4.7, 14.3.1)
│
├─ Surface-breaking crack?
│   ├─ No coating, or it can be stripped ────► Penetrant (any non-porous material) or
│   │                                          magnetic particle (ferromagnetic only)
│   └─ Coating must stay ────────────────────► Eddy current array or ACFM (conductive metals)
│
├─ Just below the surface? ──────────────────► Eddy current at low frequency, or dual array ultrasonics
│
├─ Deep inside?
│   ├─ Metal ────────────────────────────────► Phased array / TFM ultrasonics; CT or radiography for voids
│   └─ Composite or bonded joint ────────────► Ultrasonics, thermography or shearography
│
└─ Unknown: is the whole part sound? ────────► Resonance testing (screening only)
```

</details>

**Selection by inspection problem**

| Inspection problem | First choice | Alternative or complement | Watch out for |
|---|---|---|---|
| Fine surface cracks, bare metal | Fluorescent penetrant; magnetic particle on ferromagnetic steel | Eddy current | Smeared metal or residual coating closes the crack to penetrant |
| Surface cracks under paint | Eddy current array | ACFM | Conductive or uneven metallic coatings disturb the signal |
| Crack depth sizing | ACFM (surface-breaking); TFM, phased array or TOFD | Eddy current with matched reference cracks | Inclined and clustered cracks are hard to size |
| Cracks in threads and at stress raisers | ACFM or shaped eddy current probes | Magnetic particle after disassembly (steel) | Probe must reach the root |
| Pitting and corrosion on an exposed surface | Laser scanning or structured light | Contact gel imaging, eddy current array | Optical methods measure the coating, not the metal |
| Hidden corrosion and wall loss | Ultrasonic thickness or corrosion mapping | EMAT, low frequency or pulsed eddy current | Pit tips can be missed by a coarse scan |
| Internal fatigue cracks | Phased array or TFM ultrasonics | CT on small parts | Crack orientation relative to the beam |
| Porosity, voids and inclusions in castings, welds and additive parts | Radiography or CT | Phased array ultrasonics | Section thickness and density limit penetration |
| Delamination and disbonds in composites | Ultrasonic C-scan | Flash thermography, shearography | Film radiography is weak on delaminations parallel to the surface |
| Internal bores and blind sides | Measuring video borescope | Rotating or shaped eddy current probes | The borescope sees surfaces only |
| Grinding burn on hardened steel | Magnetic Barkhausen noise | Nital etch (current industry reference) | Ferromagnetic steels only; needs reference samples |
| Fast go or no-go on a repeated part | Resonance testing | Eddy current sorting | No flaw location or size |

### 14.2 Principles and detection zones

The physical principle largely decides which flaws can be found and whether a coating must come off. This table is organised by principle; the profiles in [14.3](#143-technology-profiles) are organised by detection zone.

| Principle | Technologies | Detection zone | Coating removal needed? |
|---|---|---|---|
| Electromagnetic | Eddy current (ET), eddy current array (ECA), ACFM, magnetic flux leakage (MFL), Barkhausen noise | Surface and near surface | Usually not for thin, uniform, non-conductive coatings |
| Magnetic particle | MT, wet fluorescent or dry | Surface and slightly below, ferromagnetic only | Often, depending on coating thickness and procedure |
| Capillary | Visible and fluorescent penetrant (PT, FPI) | Open to the surface only | Yes |
| Ultrasonic | Conventional UT, phased array (PAUT), FMC/TFM, EMAT, air-coupled, laser UT | Below the surface to full volume; weak very close to the probe face | Usually not if well bonded, but coatings attenuate the signal |
| Radiographic | Digital radiography (DR), computed tomography (CT) | Full volume | No |
| Thermal and optical-mechanical | Active thermography, shearography | Near surface; depth depends on material | Usually not; coating affects the response |
| Optical surface and remote visual | 3D scanning, interferometry, contact gel imaging, video borescope | Exposed surface only | The top layer is what is measured |
| Vibration and acoustic | Resonance testing, acoustic emission, tap testing | Whole part, or active defects | No |

**Eddy current depth.** The field falls to about 37% of its surface value at the standard depth of penetration, δ = 1/√(π f μ σ). Higher frequency, conductivity or permeability all make it shallower. These values are calculated from typical material properties:

| Material (assumed properties) | 1 kHz | 10 kHz | 100 kHz | 1 MHz |
|---|---|---|---|---|
| Aluminium alloy (20 MS/m) | 3.6 mm | 1.1 mm | 0.36 mm | 0.11 mm |
| Magnesium alloy (7 MS/m) | 6.0 mm | 1.9 mm | 0.60 mm | 0.19 mm |
| Titanium alloy (0.58 MS/m) | 21 mm | 6.6 mm | 2.1 mm | 0.66 mm |
| Ferromagnetic steel (4 MS/m, relative permeability 100) | 0.80 mm | 0.25 mm | 0.08 mm | 0.03 mm |

The formula ignores coil size, lift-off and part thickness, so real reach is often less, especially with small probes. Use it to choose a starting frequency, then prove depth on a reference block.

The eddy currents also **lag in phase** by about one radian (57°) for each standard depth, and the measured signal turns by roughly twice that because the effect travels down and back. This is how an operator, or an algorithm, separates deep flaws from shallow ones and from lift-off. Keep the phase, not only the amplitude, when recording data for AI.

![Log chart of eddy current penetration depth against frequency for titanium, magnesium, aluminium and ferromagnetic steel](images/eddy-current-depth.svg)

**Ultrasonic wavelength.** Wavelength is sound velocity divided by frequency. A common rule of thumb is that a flaw needs to be about half a wavelength or larger to be detected reliably. At 5 MHz, longitudinal waves are about 1.2 mm long in steel and 1.3 mm in aluminium, and shear waves in steel about 0.65 mm. Raising the frequency improves resolution but increases attenuation, particularly in coarse-grained castings and composites.

**Ultrasonic beam: near field and spread.** Close to the probe the sound pressure rises and falls irregularly, so sizing there is unreliable. For a round probe this near field ends at about `N = D² ÷ (4 × wavelength)`, and beyond it the beam widens by a half angle of `sin γ = 1.22 × wavelength ÷ D`. A 10 mm, 5 MHz probe on steel has a near field of about 21 mm and a half angle of about 8°. A larger probe or higher frequency gives a narrower beam but a longer near field. A delay line or dual element probe helps with thin parts, and phased arrays can only focus within the near field of their active aperture.

**CT resolution.** Voxel size is roughly the detector pixel pitch divided by the geometric magnification, and a feature normally needs to span several voxels. Larger parts sit further from the source, so magnification falls: small parts can be scanned finely, large parts cannot.

**Radiographic sharpness.** The focal spot blurs edges by `Ug = focal spot × (part to detector ÷ source to part)`. A 1 mm spot, 1,000 mm from the flaw with the detector 50 mm behind it, gives 0.05 mm of blur. Keep the detector close to the part, or use a micro focus source when magnifying. Prove image quality on every set-up with an image quality indicator (IQI).

**Thermography time and depth.** Heat reaches a flaw at depth z after roughly `t ≈ z² ÷ α`, where α is the thermal diffusivity. Twice the depth takes four times as long, and contrast falls sharply. Calculated from typical properties:

| Material (assumed diffusivity) | 1 mm | 2 mm | 4 mm |
|---|---|---|---|
| CFRP, through thickness (0.42 mm²/s) | 2.4 s | 9.5 s | 38 s |
| Titanium alloy (2.9 mm²/s) | 0.34 s | 1.4 s | 5.5 s |
| Steel (12 mm²/s) | 0.08 s | 0.33 s | 1.3 s |
| Aluminium alloy (50 mm²/s) | 0.02 s | 0.08 s | 0.32 s |

This is why thermography suits composites, and why aluminium needs a short, powerful flash and a camera running at hundreds of frames per second. As a rule of thumb, a flaw should be at least about twice as wide as it is deep.

![A small part near the source has high magnification; a large part further away has low magnification](images/ct-magnification.svg)

### 14.3 Technology profiles

Profiles are grouped by **where each method finds flaws**. Several methods work in more than one zone, so each appears once, under its main strength, and its detection zone line says what else it covers.

| Group | Use it when | Methods |
|---|---|---|
| **A** [Surface only](#1431-group-a-surface-only) | The flaw is open to, or part of, the exposed surface | [Penetrant](#penetrant-testing); [3D scanning, interferometry, contact gel imaging, video borescope](#optical-surface-and-remote-visual-methods) |
| **B** [Surface and near surface](#1432-group-b-surface-and-near-surface) | The flaw is at or just under the surface of a metal, possibly beneath paint | [Eddy current and arrays](#eddy-current-and-eddy-current-array); [ACFM, magnetic particle, flux leakage, Barkhausen noise](#acfm-and-magnetic-methods) |
| **C** [Subsurface and internal](#1433-group-c-subsurface-and-internal) | The flaw is hidden inside the part or at a bond line | [Ultrasonics](#ultrasonic-testing); [radiography and CT](#radiography-and-computed-tomography); [thermography and shearography](#thermography-and-shearography) |
| **D** [Whole part or active flaws](#1434-group-d-whole-part-or-active-flaws) | You need to know whether the part is sound, or whether damage is growing | [Resonance](#resonance-testing); [acoustic emission and tap testing](#acoustic-emission-and-tap-testing) |

![Cross-section of a coated part showing how deep each NDT method reaches, grouped into surface only, surface and near surface, subsurface and internal, and whole part](images/ndt-detection-zones.svg)

![Side views of penetrant, eddy current, magnetic particle, ultrasonic, radiographic and thermographic testing](images/ndt-principles.svg)

#### 14.3.1 Group A: surface only

##### Penetrant testing

**Detection zone.** Flaws open to the surface only. Any coating must come off first.

**How it works.** A coloured or fluorescent liquid enters surface-breaking flaws by capillary action. Excess is removed, and a developer draws the liquid back out to form an indication.

- **Finds:** cracks, laps, porosity and leaks open to the surface in any non-porous material.
- **Strengths:** low cost, whole part in one process, works on complex shapes and non-magnetic alloys.
- **Limitations:** coatings must be removed and the part cleaned, often with an etch after machining or blasting; chemical handling; gives no depth. Results depend on process control and the inspector.
- **Vision link:** camera evaluation of fluorescent indications is an established automation route. See [13.3](#133-primary-aerospace-use-cases) and [13.7](#137-recommended-starting-configurations).

##### Optical surface and remote visual methods

**Detection zone.** The exposed surface only, which means the coating if there is one.

These overlap directly with machine vision. They measure surface damage well, but they do not detect cracks reliably and they see only the top layer.

| Method | Best for | Main limits |
|---|---|---|
| **Handheld laser scanning** (see [4.7.2](#472-laser-line-triangulation-profilers)) | Dents, wear, corrosion area and comparison with CAD on large parts | Line of sight; often needs targets; polished metal may need spray |
| **Handheld interferometry** | Micrometre-level depth of pits, scratches and edge breaks | Small field of view; glare on mirror finishes; sizing rather than screening |
| **Contact gel imaging** | Texture and small defects on shiny surfaces, because the gel removes glare | Contact needed; the gel wears; one spot at a time |
| **Measuring video borescope (RVI)** | Bores, blind sides and assembled equipment, with 3D measurement of indications | Surface only; accuracy falls with distance from the tip |

For borescope measurement, about ±0.05 mm is achievable only under ideal conditions, and features much below 0.125 mm are difficult to measure. Run a gauge R&R study for each application `[CONFIRM]`.

#### 14.3.2 Group B: surface and near surface

##### Eddy current and eddy current array

**Detection zone.** Surface and near surface, through thin non-conductive coatings. Depth depends on material and frequency (see the table in [14.2](#142-principles-and-detection-zones)).

**How it works.** A coil carrying alternating current induces eddy currents in a conductive part. A crack or a change in material disturbs them and alters the coil impedance. An array multiplexes many coils, so one pass covers a wide strip and produces a C-scan image.

- **Finds:** surface and near-surface cracks, corrosion, pitting, heat damage; also sorts alloys and measures conductivity and non-conductive coating thickness.
- **Strengths:** no couplant, fast, inspects through paint, portable, digital record. Flexible arrays follow curved surfaces.
- **Limitations:** conductive materials only; shallow in ferromagnetic steel; sensitive to lift-off, edges and geometry; does not measure scores or wear steps. Accurate depth sizing needs a suitable probe design.

##### ACFM and magnetic methods

| Method | Detection zone | How it works | Best for | Main limits |
|---|---|---|---|---|
| **ACFM** | Surface; only slightly below | Uniform alternating current is induced in the surface; sensors read the magnetic field as current flows around and under a crack | Length and depth sizing of surface-breaking cracks, through paint and without electrical contact. Depth sizing to about 25 mm is quoted `[CONFIRM]` | Narrow defect range; on inclined cracks it measures the crack path, not the through-wall depth; multiple cracks reduce accuracy |
| **Magnetic particle (MT)** | Surface; slightly below | The part is magnetised; particles gather where flux leaks at a flaw | Fast, sensitive crack detection on ferromagnetic steel | Not for aluminium, magnesium, titanium or austenitic stainless steel; two field directions needed; demagnetise and clean afterwards |
| **Magnetic flux leakage (MFL)** | Surface and near surface; through the wall on thin plate and pipe | Strong magnetisation; sensors detect leakage at metal loss | Corrosion and wall loss on ferromagnetic plate, pipe and rope | Ferromagnetic only; sizing is indirect |
| **Magnetic Barkhausen noise** | Shallow surface layer | Measures noise from magnetic domain movement, which depends on hardness and residual stress | Grinding burn and stress checks on hardened steel gears and bearings | Ferromagnetic only; comparative, so it needs reference samples |

#### 14.3.3 Group C: subsurface and internal

##### Ultrasonic testing

**Detection zone.** Below the surface to full depth. Also covers surface-breaking cracks, especially from the opposite face. Weak very close to the probe, unless dual arrays are used.

**How it works.** High frequency sound (typically 0.5 to 10 MHz for general phased array equipment) travels through the part and reflects from flaws and boundaries. Arrival time gives depth.

| Variant | What it adds | Best for | Main limits |
|---|---|---|---|
| **Conventional UT** | Single element, A-scan or thickness reading | Thickness, simple geometry | Slow by hand; operator skill |
| **Phased array (PAUT)** | Many elements steered and focused electronically; sector and C-scan images | Internal cracks, welds, corrosion mapping | Couplant, dead zone near the probe, geometry echoes |
| **FMC / TFM** | Records every transmit and receive pair, then focuses at every image point | Sharper images and better flaw characterisation | Data heavy; result depends on the chosen wave path. ISO 23865 assumes homogeneous, isotropic material |
| **Plane wave (PWI) and phase coherence imaging (PCI)** | PWI speeds up TFM; PCI uses signal phase rather than amplitude | Faster scans; small or diffraction-type indications | Newer, so fewer procedures and codes |
| **Dual array (pitch-catch)** | Separate transmit and receive arrays | Near-surface flaws and noisy materials | Needs a host instrument; probe size |
| **Time of flight diffraction (TOFD)** | Separate transmitter and receiver either side of a weld; times the weak signals diffracted from the flaw tips | Measuring crack height accurately in thick welds, with little dependence on flaw angle | Dead zones at both surfaces; coarse grain hides the weak signals; usually paired with pulse echo or phased array |
| **Guided waves** | Low frequency waves travel tens of metres along pipe or plate from one position | Screening long or buried pipe for metal loss | Screening only: follow up with local thickness checks. Range falls with coatings, soil and fittings |
| **EMAT** | Generates sound in the metal electromagnetically, with no couplant | Hot, rough or coated surfaces, thickness, guided waves | Conductive or ferromagnetic metals only; weak signal that falls quickly with lift-off |
| **Air-coupled UT** | No liquid couplant | Sandwich panels and light composites | Large losses at the air boundary; poor for dense metals |

- **Strengths:** the main portable route to internal flaws, with depth and size; one-sided access; no radiation.
- **Limitations:** couplant (except EMAT, laser and air-coupled), trained operators, attenuation in coarse-grained castings. A flaw parallel to the beam reflects little.

![A flaw facing the beam echoes, a flaw along the beam does not, and a phased array steers the beam to an angled flaw](images/ultrasonic-beams.svg)

##### Radiography and computed tomography

**Detection zone.** Full volume. CT also captures external and internal surface shape on parts that fit the system.

**How it works.** X-rays or gamma rays pass through the part, and denser or thicker regions absorb more. DR gives a 2D projection. CT combines many projections into a 3D volume.

- **Finds:** porosity, voids, inclusions, wall thickness variation, assembly errors. CT also gives internal dimensions and comparison with CAD.
- **Strengths:** full volume, unaffected by paint, no line of sight needed, intuitive images. CT is a strong reference for checking what other methods report, and a source of geometry for simulation.
- **Limitations:** a tight crack shows only when it lies close to the beam direction (DR) or opens wider than the voxel size allows (CT). Thick steel limits penetration. CT is a fixed installation with limits on part size and weight, and radiation controls apply.
- **Common misreading:** a clean radiograph does not prove the absence of cracks. Detection falls quickly once the crack plane tilts more than about 10° from the beam, so take more than one angle or add ultrasonics.
- **Before choosing CT:** check scan envelope, payload and penetration for each part.

##### Thermography and shearography

**Detection zone.** Mainly shallow subsurface flaws in composites and bonds. Induction thermography also covers surface cracks in metal.

- **Active thermography.** Heat is applied by flash, lamp, induction or ultrasound, and an infrared camera watches the surface cool. Subsurface flaws change the heat flow. It is fast, non-contact and well suited to composite skins and bonds. Contrast falls quickly with depth, so shallow flaws show best. **Induction thermography** heats metal directly and shows surface cracks without chemicals. Camera guidance is in [4.6](#46-other-spectral-and-thermal-options-swir-nir-uv-thermal).
- **Shearography.** A laser speckle interferometer compares the surface before and during a light load (vacuum, heat or vibration). Disbonds and delaminations appear as local strain changes. It covers large sandwich panels quickly, but needs a load that opens the flaw, and it gives limited depth information.

#### 14.3.4 Group D: whole part or active flaws

##### Resonance testing

**Detection zone.** The whole part at once, with no flaw location or size.

- **Process compensated resonance testing (PCRT).** The part is vibrated over a swept frequency range and its resonance pattern is compared with a teaching set of good and bad parts. It is fast and objective for whole-part screening, but does not locate or size flaws. It needs consistent parts, because normal variation in mass or dimensions can mask defects.
- **Nonlinear resonance.** Looks for resonance shifts as the vibration amplitude rises, which indicates contact-type flaws such as closed cracks. The part acts as its own reference. Independent published evidence is limited, so test it on your own parts `[CONFIRM]`.

##### Acoustic emission and tap testing

**Detection zone.** Acoustic emission covers active flaws anywhere within sensor range. Tap testing covers the area around each tap.

- **Acoustic emission (AE).** Sensors listen for energy released as a crack grows under load. It suits proof tests, pressure vessels and rigs. It finds only active defects and is sensitive to background noise.
- **Tap testing.** A change in tone suggests a disbond or loose part. It is simple but subjective; instrumented tap or resonance methods give a recordable result.

### 14.4 Materials, coatings and access

| Material | Works well | Limited or unsuitable |
|---|---|---|
| Aluminium alloys | ET and ECA, PT, UT, radiography and CT | MT, MFL and Barkhausen noise do not work |
| Magnesium alloys | ET and ECA, PT with compatible chemicals, radiography and CT | MT does not work; UT can be attenuated in coarse-grained castings `[CONFIRM]` by trial |
| Ferromagnetic steels | MT, ACFM, UT, PT, ET for surface cracks, Barkhausen noise | ET is very shallow; CT is limited by thickness |
| Titanium and nickel alloys | FPI, ET, UT | MT does not work; coarse grain adds ultrasonic noise |
| Austenitic stainless steel | PT, ET | MT does not work; welds and castings scatter ultrasound |
| CFRP and sandwich panels | UT, thermography, shearography, CT on small parts | MT does not work; ET is specialist because conductivity is low and directional |
| Additively manufactured metal | CT, resonance screening, PT after surface finishing | Rough surfaces give PT background and poor UT coupling |

**Coatings**

- **Paint and primer:** ECA and ACFM work through thin, uniform, non-conductive layers. Sensitivity falls as the coating gets thicker, because it adds lift-off. Calibrate with a shim of equal thickness.
- **Plating and metallic coatings:** these change the eddy current response and can hide flaws in the base metal. Treat each combination as a separate trial.
- **Anodising, conversion coats and shot peening:** effects vary by process. Include them in the reference samples `[CONFIRM]`.
- **Optical methods measure the coating.** Corrosion under intact paint is invisible to them. Use ECA or UT, or strip the part.

**Access.** Check probe size, cable and angle against the tightest feature before comparing sensitivity figures. A less sensitive probe that reaches the crack is more useful than a better one that does not.

### 14.5 NDT comparison matrix

Key as in section [1](#1-how-to-use-this-guide): ●●● strong, ●● good, ● limited, – poor or not applicable. Cost is relative. Groups are those in [14.3](#143-technology-profiles): **A** surface only, **B** surface and near surface, **C** subsurface and internal, **D** whole part or active flaws.

| Group | Technology | Surface cracks | Surface shape and wear | Near surface | Deep internal | Through paint | Sizing | Portable | Equipment cost | Maturity |
|---|---|---|---|---|---|---|---|---|---|---|
| **A** | Penetrant (PT, FPI) | ●●● | – | – | – | – | ● (length) | ●● | Low (line: high) | Very high |
| **A** | 3D scanning | – | ●●● | – | – | – | ●●● (geometry) | ●●● | Medium to high | Very high |
| **A** | Contact gel imaging | ● | ●●● | – | – | – | ●●● (relief) | ●●● | Medium | Medium |
| **A** | Measuring borescope | ● | ●● | – | – | – | ●● | ●●● | Medium to high | Very high |
| **B** | Eddy current, single probe | ●●● | – | ●● | – | ●●● | ●● | ●●● | Low to medium | Very high |
| **B** | Eddy current array | ●●● | ● (corrosion) | ●● | – | ●●● | ●● | ●●● | Medium to high | High |
| **B** | ACFM | ●●● | – | ● | – | ●●● | ●●● (crack depth) | ●●● | Medium | High |
| **B** | Magnetic particle | ●●● (ferromagnetic) | – | ● | – | ● | ● (length) | ●● | Low to medium | Very high |
| **C** | Conventional UT | ● | – | ● | ●●● | ●● | ●● | ●●● | Low to medium | Very high |
| **C** | Phased array and TFM | ●● | – | ●● | ●●● | ●● | ●●● | ●●● | Medium to high | High |
| **C** | EMAT | ● | – | ● | ●● | ●● | ● | ●●● | Medium to high | Medium to high |
| **C** | Digital radiography | ● | – | ●● | ●● (voids) | ●●● | ●● (2D) | ● | High | Very high |
| **C** | CT | ●● (small parts) | ●● | ●●● | ●●● | ●●● | ●●● | – | Very high | High |
| **C** | Active thermography | ●● (induction) | – | ●●● (composites) | – | ●● | ●● | ●● | Medium to high | Medium to high |
| **C** | Shearography | – | – | ●●● (composites) | ● | ●● | ● | ●● | High | Medium to high |
| **D** | Resonance testing | ●● (screening) | – | ●● (screening) | ●● (screening) | ●●● | – | ● | Medium to high | Medium to high |
| **D** | Acoustic emission | ● (active) | – | ● (active) | ● (active) | ●●● | – | ●● | Medium | High |

**No single row covers everything.** A practical set for coated metal parts takes one method from each of the first three groups: optical for geometry and access (A), electromagnetic for surface cracks (B) and ultrasonic for internal flaws (C), with CT as the laboratory reference.

### 14.6 Combining NDT with machine vision and AI

| Pattern | How it works | Benefit |
|---|---|---|
| **Vision screens, NDT confirms** | Cameras or 3D scanning cover the whole surface; NDT is applied to flagged areas and known hot spots | Saves NDT time. It must never replace a mandatory NDT zone |
| **Vision reads the NDT indication** | Cameras evaluate fluorescent penetrant or magnetic particle indications | Consistent evaluation and an image record |
| **Vision positions the probe** | 3D scan or camera tracking locates the part and guides a robot or handheld probe | Repeatable coverage, results mapped to CAD |
| **Data fusion** | Register C-scan, CT, thermal and 3D surface data in one coordinate frame | Links surface damage to what lies beneath it |
| **AI on NDT data** | Segmentation or detection on C-scans, B-scans, radiographs, CT slices and thermal sequences | Faster screening, less operator variation |

**AI on NDT data: practical points**

- Methods in section [8](#8-ai-methods-for-detection-and-classification) carry over: segmentation for C-scans and CT, detection for radiographs, anomaly detection where defects are rare.
- Keep the raw signal (A-scan, impedance plane, 16-bit image). Screenshots with a colour map lose information.
- Real defects are scarce. Use seeded flaws and simulation for training, but keep real flaws for the test set.
- Validate with POD and false call rate (section [13.5](#135-quality-standards-certification-and-validation)), not only mAP or IoU.
- Decide whether the software **assists** a qualified inspector or **replaces** the decision. The evidence needed is very different. ASTM E3327 gives guidance on qualifying assisted defect recognition for digital radiography, and does not cover systems with no human review.
- ENIQ Recommended Practice 13 (2021) describes how to qualify NDT systems that use machine learning. It was written for the nuclear industry but is a useful model elsewhere.
- Freeze the model for qualified inspection. A model that keeps learning in service is no longer the one that was qualified.
- Watch for **automation bias**: inspectors tend to accept what the software marks and look less hard elsewhere. Test the inspector and software together, not the software alone.
- Published progress is strongest in nuclear ultrasonic testing, where AI has been used in qualified inspections. Do not assume that this evidence transfers to another part or sector.

### 14.7 Emerging NDT technologies

The readiness views are engineering judgement `[CONFIRM]`.

| Technology | Potential | Main barrier | Readiness view |
|---|---|---|---|
| Resonance screening (PCRT, nonlinear) | Whole-part go or no-go in minutes or less | No location or size; PCRT needs a teaching set | Trial in 1 to 2 years |
| Robotic 3D metrology with automatic reporting | Repeatable surface damage maps against CAD | Surface only | Trial in 1 to 2 years |
| Induction thermography | Chemical-free crack screening of gears and complex metal parts | Depth and sizing need validation; coatings affect heating | 2 to 3 years |
| AI analysis of eddy current and ultrasonic data | Less operator variation, faster review | Training data and validation for each part | 2 to 3 years |
| Optical (airborne) acoustic emission | Crack growth monitoring on test rigs without contact | Background noise; active defects only | 2 to 3 years, test rigs |
| Laser ultrasonics | Couplant-free, non-contact ultrasonics on contoured parts | Laser safety enclosure, cost, surface effects | 3 to 5 years |
| Nonlinear ultrasonics | Signs of fatigue damage before a crack forms | Expert set-up and interpretation | 3 to 5 years |
| Terahertz imaging | Coating thickness and defects under non-conductive layers | Cannot penetrate metal or conductive CFRP | 3 to 5 years |
| Portable backscatter X-ray | One-sided imaging of hidden corrosion | Radiation safety, resolution | Monitor |

Laser ultrasonics is already used in some composite production lines. The view above is for portable use on coated metal parts.

### 14.8 NDT standards, qualification and safety

Editions were checked in December 2026 through publishers' and resellers' public listings, not the full texts. Confirm the edition that your contract calls up `[CONFIRM]`.

| Area | Standard | Covers |
|---|---|---|
| Personnel | [EN 4179:2026](https://www.evs.ee/en/evs-en-4179-2026) / NAS 410 | Qualification of aerospace NDT personnel: eddy current, penetrant, magnetic particle, radiographic, shearographic, thermographic and ultrasonic |
| Personnel | [ISO 9712:2021](https://www.iso.org/standard/75614.html) | Third-party certification of industrial NDT personnel |
| Penetrant | [ASTM E1417/E1417M-21e1](https://store.astm.org/e1417_e1417m-21e01.html) | Minimum requirements for penetrant testing of non-porous parts |
| Magnetic particle | [ASTM E1444/E1444M-26](https://store.astm.org/e1444_e1444m-26.html) | Aerospace magnetic particle testing, wet fluorescent method |
| Eddy current | [ISO 15549:2019](https://www.iso.org/standard/75550.html); [ISO 15548-1:2026](https://www.iso.org/standard/87406.html) | General principles; instrument characteristics and verification |
| Eddy current array | [ASTM E2884-22](https://store.astm.org/e2884-22.html); [ASTM E3052-21](https://store.astm.org/e3052-21.html) | Guide to conformable arrays; carbon steel welds |
| ACFM | ASTM E2261/E2261M | Examination of welds |
| Ultrasonic | ASTM E2375; ASTM E2700 | Wrought products; phased array testing of welds |
| Ultrasonic arrays | [ISO 23865:2021](https://www.iso.org/standard/78034.html); [ISO 18563-1:2022](https://www.iso.org/standard/82513.html) | General use of FMC/TFM; phased array instrument verification |
| Ultrasonic, TOFD | [ISO 16828:2025](https://www.iso.org/standard/86368.html); [ISO 10863:2020](https://www.iso.org/standard/75443.html) | General principles for detection and sizing; use on welds |
| Ultrasonic, composites | [ASTM E2580-24](https://store.astm.org/e2580-24.html) | Flat panel composites and sandwich core in aerospace |
| Radiography and CT | [ASTM E1742/E1742M-23](https://store.astm.org/e1742_e1742m-23.html); ASTM E2698; ASTM E1570; ISO 15708 (parts 1 to 4) | Radiographic practice; digital detector arrays; fan beam CT; CT terminology, principles, operation and qualification |
| Radiography of welds | [ISO 17636-2:2022](https://www.iso.org/standard/78320.html) | X-ray and gamma techniques with digital detectors |
| AI and assisted evaluation | [ASTM E3327/E3327M-21](https://store.astm.org/e3327_e3327m-21.html); [ENIQ RP 13](https://snetp.eu/wp-content/uploads/2021/06/ENIQ_RP13_Issue1.pdf) | Assisted defect recognition in digital radiography; qualification of NDT systems that use machine learning |
| Thermography | [ASTM E2582-21(2025)](https://store.astm.org/e2582-21r25.html) | Flash thermography of aerospace composite panels and repairs |
| Shearography | [ASTM E2581-14(2023)](https://store.astm.org/e2581-14r23.html) | Aerospace polymer composites and sandwich core |
| Resonance | [ASTM E2534-20(2025)](https://store.astm.org/e2534-20r25.html) | PCRT with swept sine input |
| Additive manufacturing | [ISO/ASTM TR 52905:2023](https://www.iso.org/standard/82539.html) | Defect detection in metal additive parts (a technical report) |
| Reliability | MIL-HDBK-1823A; ASTM E2862; ASTM E3023 | POD study design (guidance only); hit/miss analysis; signal response analysis |

**Three points that are often missed**

- **Metrology accreditation is not NDT qualification.** ISO/IEC 17025 calibration or ISO 10360 testing proves that a scanner measures well. It does not qualify it to accept or reject parts for defects.
- **A compliant instrument is not a qualified inspection.** The procedure, reference standards, personnel and acceptance criteria all have to be approved.
- **A method that fits an existing process specification is quicker to adopt** than one that needs a new specification and newly qualified operators.

**Safety**

- **X-ray and gamma:** in Great Britain the Ionising Radiations Regulations 2017 apply. HSE guidance is that a radiography cabinet a person can enter needs [consent](https://www.hse.gov.uk/radiation/ionising/consent.htm), and one that cannot be entered needs [registration](https://www.hse.gov.uk/radiation/ionising/registration.htm). Consult a radiation protection adviser early.
- **Lasers** (laser UT, shearography, scanners) and **UV-A lamps**: see [5.9](#59-illumination-safety).
- **Chemicals and magnetic fields:** penetrant and etch chemicals need COSHH assessment. Strong magnetising equipment can affect pacemakers and other implants.

### 14.9 NDT scoping questions and pitfalls

**Ask at the start**

- What is the smallest flaw that matters, and who set that size (stress analysis, drawing, specification)?
- What type of flaw is it, where is it, and which way does it run?
- What are the alloy, heat treatment, grain structure, coating stack and surface finish?
- Can the coating be removed, and at what cost?
- What are the tightest access dimensions, and is the part assembled or stripped?
- Is the need to detect, to size, or to monitor? Each needs different evidence.
- Which process specification and personnel qualification apply? Is a new method allowed?
- Are parts or coupons with known flaws available for trials?
- What output is needed: pass or fail, a map on CAD, input for finite element analysis?

**Common pitfalls**

| Pitfall | Consequence | Mitigation |
|---|---|---|
| Quoting the smallest flaw ever found as the capability | Overstated performance | Use a90/95 from a POD study: the largest flaw that could be missed matters |
| Trials on simple notches only | Real, tight cracks behave differently | Include real or realistic fatigue cracks |
| Reference block of a different alloy or with no coating | Wrong sensitivity and depth | Match alloy, heat treatment, geometry and coating |
| Scanning in one direction only | Cracks along the beam or current are missed | Use two directions or suitable array layouts |
| Taking a clean optical scan as proof of soundness | Cracks and hidden corrosion escape | State that the scan covers surface geometry only |
| Comparing methods on datasheets | Different conditions make the numbers incomparable | Side by side trial on the same parts, including the current method |
| Exporting images only | No later re-analysis or AI training | Agree open raw data formats, for example [DICONDE](https://store.astm.org/e2339-21.html), at purchase |

[↑ Back to contents](#contents)

---

## 15. Technology versus use case matrix

Ratings are guidance for a first shortlist. See section [1](#1-how-to-use-this-guide) for the key (●●● strong, ●● good, ● limited, – poor or not applicable).

### 15.1 Acquisition technologies

| Technology | Surface defects | 2D gauging | 3D form and height | Colour | Material identification | Shiny surfaces | Transparent items | Continuous web | Moving parts and tracking | Codes and OCR |
|---|---|---|---|---|---|---|---|---|---|---|
| Monochrome area scan | ●●● | ●●● | – | – | – | ●● | ●● | ● | ●●● | ●●● |
| Colour area scan | ●● | ●● | – | ●●● | ● | ● | ● | ●● | ●● | ●● |
| Polarised camera | ●● | ● | ● | – | ● | ●●● | ●●● | ● | ●● | ●● |
| Line scan (mono or colour) | ●●● | ●● | – | ●●● (colour) | ● | ●● | ●● | ●●● | ●● | ●● |
| Hyperspectral (VNIR, SWIR) | ● | – | – | ●● | ●●● | ● | ● | ●● | ● | – |
| NIR or SWIR imaging | ●● | ● | – | – | ●● | ● | ●● | ●● | ●● | ● |
| Thermal and active thermography | ● (subsurface ●●) | – | – | – | ● | ● | – | ● | ● | – |
| Structured light | ●● | ● | ●●● | – | – | ● | – | – | ● | – |
| Laser line triangulation | ●● | ● | ●●● | – | – | ●● | – | ●● | ●● (inline) | – |
| Passive stereo | ● | ● | ●● | – | – | ● | – | – | ●● | – |
| Active stereo (IR) | ● | – | ●● | – | – | ● | – | – | ●● | – |
| Time of flight | ● | – | ●● (coarse) | – | – | ● | – | – | ●● | – |
| Photometric stereo | ●●● (relief) | – | ●● (relief) | – | – | ● | – | – | – | ●● (embossed) |
| Deflectometry | ●●● (gloss) | – | ●● (slope) | – | – | ●●● | ●● | – | – | – |
| 3 chip prism colour | ●● | ●● | – | ●●● | ● | ● | ● | ●● | ●● | ●● |
| Dual sensor RGB plus NIR | ●● | ● | – | ●●● | ●● | ● | ● | ●● | ●● | ●● |
| TDI line scan | ●●● | ●● | – | ●● (colour TDI) | ● | ●● | ●● | ●●● | ●● | ●● |
| Contact image sensor (CIS) | ●● | ●● | – | ●● | – | ● | ●● | ●●● | ● | ●● |
| Shape from shading system | ●●● (shiny metal) | – | ●● (relief) | – | – | ●●● | – | – | ● | ●● (embossed) |
| Monochrome with telecentric optics and collimated backlight | ● | ●●● | – | – | – | ●● | ●● | – | ●● | – |
| High speed camera | ● | – | – | ●● | – | ● | ● | – | ●●● (diagnostics) | – |

### 15.2 Methods versus tasks

| Method | Pass or fail | Defect location | Defect size or area | Precise measurement | Counting | Pose and alignment | Unknown defects | Text reading | Few training samples |
|---|---|---|---|---|---|---|---|---|---|
| Traditional vision | ●●● | ●● | ●● | ●●● | ●●● | ●●● | – | ●● (controlled) | ●●● |
| Classification (AI) | ●●● | – | – | – | – | – | ● | – | ●● |
| Object detection (AI) | ●● | ●●● | ● | – | ●●● | ● | ● | – | ●● |
| Semantic or instance segmentation (AI) | ●● | ●●● | ●●● | ●● (with calibration) | ●● (instance) | ● | ● | – | ● |
| Panoptic segmentation (AI) | ●● | ●●● | ●●● | ●● | ●●● | ● | ● | – | ● |
| Key point detection (AI) | ● | ●● | – | ● | ●● | ●●● | – | – | ●● |
| OCR (classical or deep) | ●● (verification) | ●● | – | – | – | ● | – | ●●● | ●● (classical) |
| Anomaly detection (AI) | ●●● | ●● | ●● | – | – | – | ●●● | – | ●●● |
| Tracking | – | ●● | – | – | ●●● | ●● | – | – | ●● |
| Geometric pattern matching | ●● | ●● | – | ●● | ●●● | ●●● | – | ● | ●●● |
| Classical learned classifiers (decision trees, SVM) | ●●● | ● | – | – | ●● | ●● (regression variants) | – | ●● | ●● |
| Golden template comparison | ●●● | ●●● | ●● | – | – | – | ●● | – | ●●● |

[↑ Back to contents](#contents)

---

## 16. Cost, complexity and maturity

Relative ratings, not currency values. Convert to real figures from vendor quotes. `[CONFIRM]` pricing assumptions.

| Technology | Hardware cost | Integration effort | Expertise needed | Maturity | Typical risk |
|---|---|---|---|---|---|
| Monochrome area scan | Low | Low | Low to medium | Very high | Lighting design underestimated |
| Colour area scan | Low to medium | Low to medium | Medium (colour management) | Very high | Colour drift and calibration |
| Polarised camera | Medium | Medium | Medium | Medium to high | Lower effective resolution, signal depends on geometry |
| Line scan | Medium to high | Medium to high | Medium to high | Very high | Encoder sync, line light power, alignment |
| Hyperspectral | High | High | High (spectroscopy, chemometrics) | Medium to high | Calibration transfer, data volume |
| NIR or SWIR imaging | Medium to high | Medium | Medium | High | Optics and lighting availability |
| Thermal and active thermography | Medium to high | High | High | Medium to high | Heating control, interpretation |
| Structured light | Medium to high | Medium to high | Medium to high | High | Surface finish, occlusion, vibration |
| Laser line triangulation | Medium | Medium | Medium | Very high | Surface reflectance, translucency |
| Passive stereo | Low to medium | Medium | Medium to high | High | Texture and calibration drift |
| Active stereo (IR) | Low | Low to medium | Low to medium | High | Sunlight, shiny parts |
| Time of flight | Low to medium | Low | Low to medium | High | Multipath, accuracy limits |
| Photometric stereo | Low to medium | Medium | Medium to high | Medium | Static part, lighting calibration |
| Deflectometry | Medium to high | Medium to high | High | Medium | Geometry and calibration complexity |
| TDI line scan | High | High | Medium to high | High | Speed matching and alignment |
| Contact image sensor | Medium | Low to medium | Low to medium | High | Short working distance, flat parts only |
| 3 chip prism colour | Medium to high | Medium | Medium | High | Lens matching, cost |
| Shape from shading system | Medium to high | Low to medium (packaged) | Medium | Medium to high | Limited field of view |
| Smart 3D sensor | Medium | Low | Low to medium | High | Fixed optics and measuring range |
| Smart camera | Low to medium | Low | Low to medium | Very high | Processing limits as requirements grow |
| High speed recording camera | High | Low to medium | Medium | High | Lighting power, recording length |
| MWIR or LWIR thermal | Medium to high (MWIR high) | Medium | High for true thermography | High | Emissivity and calibration |
| Traditional vision software | Low to medium | Low to medium | Medium | Very high | Brittleness to variation |
| Supervised AI | Medium (GPU, labelling) | Medium to high | High (data and MLOps) | High (growing) | Data quality, drift, validation burden |
| Anomaly detection AI | Medium | Medium | Medium to high | Medium to high | Threshold setting, false alarms |
| Panoptic segmentation | Medium to high | High | High | Medium | Annotation cost, deployment complexity |

[↑ Back to contents](#contents)

---

## 17. Performance summary (indicative)

| Technology | Resolution or spatial detail | Speed | Accuracy class |
|---|---|---|---|
| Monochrome area scan | Sub megapixel to over 100 MP | Tens to hundreds of frames per second | Subpixel edge measurement with telecentric optics |
| Colour area scan | Same classes, lower effective resolution | Similar | Colour accuracy depends on calibration |
| Polarised camera | Typically single digit to low double digit MP raw | Similar to area scan | Derived polarisation maps at reduced spatial resolution |
| Line scan | Hundreds to many thousands of pixels per line | Kilohertz to hundreds of kilohertz line rates | Depends on encoder and optics |
| Hyperspectral | Lower spatial resolution, tens to hundreds of bands | Often lower speed | Spectral resolution a few nm to about 10 nm |
| Structured light | Dense point clouds; fields from below 1 mm to over 1 m | Capture from a fraction of a second to several seconds; specialist systems above 30 fps | Height resolution typically 10× or more finer than lateral resolution with phase shifting |
| Laser triangulation | Profile per frame | Hundreds of Hz to tens of kHz | Z repeatability can reach micrometre scale at short range |
| Stereo (passive or active) | Depends on camera resolution | Frame rate limited by matching | Error grows with distance squared |
| Time of flight | Lower resolution depth map (mostly below VGA in 2016, megapixel emerging) | High frame rate | Millimetre to centimetre class; centimetre repeatability over about 1 m was typical in 2016 |
| Photometric stereo | Pixel level relief | Several exposures | Good relative detail, weaker absolute height |
| Deflectometry | High sensitivity to slope | Several patterns | Very sensitive to small form errors |
| TDI line scan | Up to about 16K pixels per line, line rates up to 1 MHz | Up to 256 integration stages for high line rates in low light **(2016 figure)** | Needs speed matched within about 2 to 4% |
| LWIR thermal (microbolometer) | Typically 320 × 240 or 640 × 480, megapixel emerging **(2016 figure)** | Video rates | Temperature accuracy depends on emissivity and black body calibration |
| High speed cameras | Megapixel | Above 1,000 fps, recorded to camera memory **(2016 figure)** | Not a measurement class |
| Liquid lenses | Not applicable | Refocus in about 1.4 to 15 ms | Repeatable focus under software control |

All figures are orientation only. Confirm with datasheets and a feasibility trial.

[↑ Back to contents](#contents)

---

## 18. Validation, pitfalls and scoping checklist

### 18.1 Project scoping checklist

Ask these questions at the start. The answers narrow technology choice quickly.

**Product and defect**
- What are the parts (material, finish, size, colour, variants, tolerance)?
- What defects or measurements matter, with sizes and examples? Are there defect catalogues or limit samples?
- What are the acceptance criteria (maximum defect size, tolerance, colour limit)?

**Process and environment**
- Line speed, cycle time, and part presentation (static, conveyor, robot, rotating)?
- How many inspections per second, how large is the inspection area, and how many views are needed?
- Is colour identification needed, or only a colour difference?
- What action follows each result (reject, sort, feed back to the process, guide a robot), and how far downstream is the reject point?
- Available space, working distance, access, vibration, temperature, dust, washdown, ambient light?
- Integration needs (PLC, MES, robot, traceability, rejection mechanism)?

**Data and performance**
- Are there defect samples, historical images and good samples? How many variants and how often do they change?
- Required false reject and escape rates? Cost of each?
- Required measurement uncertainty and traceability?

**Operations**
- Who maintains the system, who retrains models, how are changes controlled?
- Who will operate and configure the system, with what skills, and what operator interface and access control do they need?
- Will the system be built in-house or by a turnkey integrator, and has a sample feasibility study been done on real parts?
- Safety, regulatory and customer audit needs?

### 18.2 Acceptance criteria and validation

| Metric | Definition | Use |
|---|---|---|
| **False reject rate (FRR)** | Good parts wrongly rejected, as a fraction of good parts | Cost of scrap and rework |
| **False accept or escape rate** | Bad parts wrongly accepted, as a fraction of bad parts | Quality risk, usually the stricter limit |
| **Repeatability** | Variation when the same part is measured repeatedly under unchanged conditions | Measurement stability |
| **Reproducibility** | Variation across operators, set ups, days or machines | Robustness |
| **Gauge R&R** | Combined repeatability and reproducibility relative to tolerance | Measurement system acceptance |
| **Accuracy (trueness)** | Closeness to a traceable reference | Metrology |
| **Throughput and cycle time** | Parts per minute with all processing | Line fit |
| **Uptime and drift** | Availability and stability over time | Production readiness |

![Overlapping score distributions for good and bad parts, with a threshold splitting false rejects from escapes](images/decision-threshold.svg)

**How many parts prove it?** A system that catches all 20 defects in a trial has not proved 100% detection. With 95% confidence it has shown only about 86%. The number of *different* bad parts needed depends on the claim and on how many are missed:

| Detection rate to prove (95% confidence) | Bad parts needed, none missed | Bad parts needed, one missed |
|---|---|---|
| 90% | 29 | 46 |
| 95% | 59 | 93 |
| 99% | 299 | 473 |
| 99.9% | 2,995 | 4,742 |

Ten images of one defect count as one sample, not ten. The same table works for false rejects: 299 good parts with none rejected shows a false reject rate below 1%. Choose defects at the smallest size that matters, because easy defects prove nothing about hard ones.

**Rare defects change what a reject means.** Take 10,000 parts, 1% of them bad, with 95% detection and a 2% false reject rate. The system catches 95 of the 100 bad parts and rejects 198 good ones, so only about one reject in three is really bad. Plan for re-inspection, and do not judge the system by the share of rejects that prove good.

**Recommended validation steps**
1. Build a **golden set** of good, bad and borderline parts, labelled by agreement of several experts.
2. Keep a **hold out test set** separate from tuning or training data.
3. Test **across variation** (shifts, batches, temperature, lighting ageing, camera and lens replacement).
4. Run **shadow mode** (system decides but does not reject) before enabling rejection.
5. **Document and version** algorithms, models, calibration records and results.
6. Define **monitoring** (periodic reference part checks, drift alarms, image archive for rejects).

### 18.3 Common pitfalls

| Pitfall | Consequence | Mitigation |
|---|---|---|
| Choosing the camera before proving visibility | Defects invisible, project overruns | Run a lighting and imaging feasibility study first |
| Insufficient resolution for smallest defect | Missed defects | Apply pixels per feature rule, then confirm by trial |
| Relying on ambient light | Unstable performance | Enclosure, strobing, band pass filter |
| Ignoring part presentation variation | False rejects | Fixturing, alignment, normalisation |
| Training AI only on lab samples | Fails in production | Collect data across real conditions |
| Unrepresentative or noisy labels | Poor model, hard to diagnose | Written defect catalogue, multi annotator review |
| Testing on training data, or on other images of the same parts | Overstated accuracy | Strict hold out sets, split by part, batch or date |
| Claiming a detection rate from a handful of defects | Escapes appear in production | Size the trial from the claim (section [18.2](#182-acceptance-criteria-and-validation)) |
| Unmanaged changes (new lot, supplier, lens) | Silent performance drop | Change control and reference checks |
| Treating colour cameras as spectrophotometers | Inaccurate colour judgements | Calibrate and verify against an instrument |
| Using 3D sensors on unsuitable surfaces | Noisy or missing data | Test materials early, consider matte coatings, other modalities |
| Overlooking safety and hygiene | Compliance issues | Include laser, UV and washdown requirements in design |
| No plan for maintenance | System degrades | Cleaning schedule, calibration schedule, ownership |
| Assuming every trigger produces an image | Parts pass uninspected; corrupt images | Trigger and acquisition counters, double trigger detection, error events (section [10.4](#104-robust-image-acquisition-and-synchronisation)) |
| Leaving auto gain, exposure or iris on | Drifting images, motion blur, changing depth of field | Fix camera settings; control lighting instead |
| Driving LEDs without a current controller or heat management | Brightness drift, early failure | Current controlled strobing, thermal design, intensity monitoring |
| Standard cables on moving cameras, non locking connectors | Intermittent faults | Drag chain or robot grade cables, locking connectors |
| Office grade PC for 24/7 inspection | Failures, obsolescence | Industrial PC with long-term supply |
| Choosing a zoom lens or wide angle lens for measurement | Unstable magnification, distortion | Fixed focal, low distortion or telecentric lens |

[↑ Back to contents](#contents)

---

## 19. Glossary and abbreviations

| Term | Meaning |
|---|---|
| **a90/95** | Flaw size detected with 90% probability at 95% confidence in a POD study |
| **ACFM** | Alternating current field measurement, an electromagnetic method for sizing surface-breaking cracks |
| **Advanced coaxial** | Coaxial lighting with an extra reflection chamber for more even light on uneven reflective surfaces |
| **AE** | Acoustic emission |
| **AFP / ATL** | Automated fibre placement / automated tape laying |
| **Airy disc** | Smallest spot a perfect lens can form, set by diffraction |
| **AOI** | Automated optical inspection |
| **AoLP** | Angle of linear polarisation |
| **AS9100 / EN 9100** | Aerospace quality management system standard |
| **AS9102** | Aerospace first article inspection standard |
| **AS9132 / EN 9132** | Data Matrix quality requirements for aerospace part marking |
| **AS9146** | FOD prevention programme requirements for aviation, space and defence |
| **Bayer filter** | Colour filter mosaic on a single chip colour sensor |
| **Binning** | Combining neighbouring pixels to raise sensitivity and speed at the cost of resolution |
| **Blob analysis** | Measurement of connected pixel regions |
| **BSI** | Back side illuminated sensor, with wiring behind the photodiode |
| **CIS** | Contact image sensor: line sensor with 1:1 rod lens array, as long as the object |
| **CMM** | Coordinate measuring machine |
| **CNR** | Contrast to noise ratio: defect contrast divided by noise |
| **Collimated light** | Light whose rays are parallel, giving sharp edges and revealing shallow dents |
| **Couplant** | Liquid or gel that carries ultrasound between probe and part |
| **CRC** | Cyclic redundancy check, used to detect corrupted image data packets |
| **C-scan** | Plan view image built from ultrasonic or eddy current data |
| **CT / DR** | Computed tomography / digital radiography |
| **Deflectometry** | Surface measurement from the reflection of known patterns |
| **Depth of field** | Range of distances over which the image stays acceptably sharp |
| **DICONDE** | Image and data exchange standard for NDT (ASTM E2339), based on medical DICOM |
| **DOE** | Diffractive optical element, used to project laser patterns |
| **DoLP** | Degree of linear polarisation |
| **DPM** | Direct part marking (laser etched, dot peen, engraved codes) |
| **DSNU / FPN** | Dark signal non-uniformity, also called fixed pattern noise: pixel to pixel offset differences in darkness |
| **ΔE** | Colour difference in a colour space such as CIE L\*a\*b\* |
| **EBW / FSW** | Electron beam welding / friction stir welding |
| **EMAT** | Electromagnetic acoustic transducer, which generates ultrasound without couplant |
| **EMCCD** | Electron multiplying CCD, for extremely low light |
| **EMVA 1288** | Standard for measuring and reporting camera and sensor performance |
| **ET / ECA** | Eddy current testing / eddy current array |
| **EXSYNC / line drive** | Trigger signal, usually from an encoder, that starts each line of a line scan camera |
| **FAI** | First article inspection |
| **Fill factor** | Fraction of the pixel area that is light sensitive |
| **Flat field correction (FFC)** | Per pixel gain and offset correction for sensor non-uniformity and uneven lighting |
| **FMC / TFM** | Full matrix capture / total focusing method (ultrasonic arrays) |
| **FOD** | Foreign object debris |
| **Foundation model** | Large network pretrained on very broad data and adapted to many tasks |
| **FOV** | Field of view |
| **FPI** | Fluorescent penetrant inspection |
| **Full well capacity** | Maximum charge a pixel can hold; limits dynamic range and SNR |
| **GD&T** | Geometric dimensioning and tolerancing |
| **GenICam** | Generic software interface standard for cameras across all physical interfaces |
| **GigE Vision / USB3 Vision / CoaXPress / Camera Link (HS)** | Machine vision camera interface standards |
| **Global shutter** | All pixels exposed at the same time (suited to motion) |
| **Guard band** | Margin taken off a tolerance limit to allow for measurement uncertainty |
| **HDR** | High dynamic range imaging |
| **Hyperspectral** | Many narrow contiguous spectral bands per pixel |
| **InGaAs** | Indium gallium arsenide, the usual SWIR detector material (about 900 to 1700 nm) |
| **IoU** | Intersection over union, overlap measure for boxes and masks |
| **IQI** | Image quality indicator, a test piece that proves radiographic sensitivity |
| **LiDAR** | Light detection and ranging |
| **Lift-off** | Gap between an electromagnetic probe and the metal, including any coating |
| **Lumogen coating** | Fluorescent sensor coating that converts UV to visible light |
| **LUT** | Look-up table mapping input grey values to output values |
| **mAP** | Mean average precision, standard detection metric |
| **MBD** | Model based definition: product definition carried in the 3D CAD model |
| **MCT / InSb** | Mercury cadmium telluride and indium antimonide, cooled MWIR detector materials |
| **MFL** | Magnetic flux leakage |
| **Microbolometer** | Uncooled LWIR thermal detector that senses heat as a resistance change |
| **MSA** | Measurement system analysis |
| **MTF** | Modulation transfer function, the contrast a lens or system transfers at each spatial frequency (line pairs per mm) |
| **MT / PT / UT** | Magnetic particle, penetrant and ultrasonic testing |
| **Nadcap** | Industry accreditation programme for aerospace special processes, administered by PRI |
| **NDT / NDE** | Non-destructive testing / evaluation |
| **Near field** | Zone close to an ultrasonic probe where sound pressure varies irregularly |
| **NIR / SWIR / LWIR** | Near, short wave and long wave infrared |
| **OCR / OCV** | Optical character recognition / verification |
| **Overdrive** | Pulsing an LED above its continuous current rating for higher brief intensity |
| **Panoptic segmentation** | Unified semantic plus instance segmentation |
| **PAUT** | Phased array ultrasonic testing |
| **PCI / PWI** | Phase coherence imaging / plane wave imaging (ultrasonic arrays) |
| **PCRT** | Process compensated resonance testing |
| **Photometric stereo** | Surface shape from images under different lighting directions |
| **POD** | Probability of detection |
| **POD curve** | Probability of detection plotted against flaw size |
| **Powell lens** | Optic that produces a laser line of uniform intensity |
| **PQ** | Panoptic quality metric |
| **PRNU** | Photo response non-uniformity: pixel to pixel gain differences under uniform light |
| **PTP (IEEE 1588)** | Precision Time Protocol, used to synchronise camera clocks over Ethernet |
| **Push broom** | Line by line scanning imaging spectrograph |
| **QE** | Quantum efficiency: fraction of photons converted to electrons |
| **QIF** | Quality Information Framework (ISO 23952) for metrology data |
| **RDMA** | Remote direct memory access: network data written to memory with little CPU load |
| **ROI** | Region of interest: the part of the sensor that is read out or analysed |
| **Rolling shutter** | Rows exposed at slightly different times (can distort motion) |
| **RVI** | Remote visual inspection, usually by borescope |
| **Shape from shading** | Surface topography from several images lit from different directions; related to photometric stereo |
| **Shearography** | Laser speckle method that shows surface strain changes over hidden flaws |
| **Speckle** | Granular pattern from coherent laser light on rough surfaces |
| **Stokes parameters** | Mathematical description of the polarisation state of light |
| **Strobing** | Switching lighting on only during exposure |
| **Structured light** | Projected patterns used to compute 3D shape |
| **TBC** | Thermal barrier coating |
| **TDI** | Time delay integration line scan sensor |
| **Telecentric lens** | Lens with constant magnification over depth and no perspective error |
| **ToF** | Time of flight |
| **TOFD** | Time of flight diffraction, an ultrasonic method that sizes flaws from signals diffracted at their tips |
| **UV-A** | Long wave ultraviolet, about 315 to 400 nm, used to excite penetrant dyes |
| **VNIR** | Visible and near infrared, about 400 to 1000 nm |

[↑ Back to contents](#contents)

---

## 20. Open items for the team

Complete these before the guide is used externally.

### 20.1 Actions

1. **Confirm indicative figures** (sensor sizes, line rates, accuracies, spectral ranges) against current vendor datasheets and the team's equipment.
2. **Confirm standards and editions** cited (ISO 10360 series, ISO/IEC print and code grading, ISO 1101 or ASME Y14.5) and which apply to your sectors.
3. **Replace relative cost ratings** with price ranges where the team has quotes.
4. **Add the team's own capability evidence** (equipment, software, past projects) using the table below.
5. **Confirm data volume guidance** for supervised and anomaly detection models from pilot experience.
6. **Add case studies** (problem, setup, result) for each major section.
7. **Confirm sector priorities** (additional materials, regulated industries such as medical or aerospace).
8. **Decide document ownership** and review cycle.
9. **Update the 2016 figures.** Items marked **(2016 figure)** come from the 2016/17 handbook. Replace them with current values, especially interface data rates (section [10.3](#103-camera-interfaces-and-standards)), maximum sensor and line scan resolutions, TDI stage counts, ToF and thermal camera resolutions, and the CCD versus CMOS position.
10. **Confirm safety standard editions** for lasers (IEC/EN 60825-1) and LEDs (IEC/EN 62471), and any site rules for UV and IR sources.
11. **Confirm the shape from shading system data** (field of view and throughput) with the vendor if the team intends to offer it.
12. **Confirm aerospace requirements** for each target customer: applicable standards and editions (13.5), customer specifications, Nadcap scope, whether vision results may be used for acceptance, POD targets, and image and data retention periods.
13. **Confirm material data** used in 13.1 (thermal expansion of the specific alloys and layups).
14. **Confirm NDT content** in section [14](#14-non-destructive-testing-ndt-technologies): quoted figures, standards editions, and the readiness views in 14.7.
15. **Review the regulation summary** in section [10.8](#108-regulation-and-cyber-security) with a compliance specialist, and add the equivalent UK position.

### 20.2 Marker register

Every `[CONFIRM]` and **(2016 figure)** marker outside this section, by subsection. Clear a row when its items are confirmed or updated.

| Section | `[CONFIRM]` | (2016 figure) | Items |
|---|---|---|---|
| [4.0.1](#401-sensor-technologies) Sensor technologies | – | 1 | CCD versus CMOS |
| [4.3](#43-polarised-cameras) Polarised cameras | 1 | – | Indicative performance |
| [4.4](#44-line-scan-cameras-line-scanners) Line scan cameras (line scanners) | 1 | 1 | Indicative performance; TDI (time delay and integration) |
| [4.5](#45-hyperspectral-imaging-and-multispectral) Hyperspectral imaging (and multispectral) | 2 | – | Indicative performance; Composite and resin cure applications |
| [4.6](#46-other-spectral-and-thermal-options-swir-nir-uv-thermal) Other spectral and thermal options (SWIR, NIR, UV, thermal) | – | 1 | LWIR |
| [4.7.1](#471-structured-light-fringe-projection) Structured light (fringe projection) | 1 | – | Indicative performance |
| [4.7.2](#472-laser-line-triangulation-profilers) Laser line triangulation (profilers) | 1 | – | Indicative performance |
| [4.7.5](#475-time-of-flight-tof) Time of flight (ToF) | – | 1 | Handbook context (2016 figure) |
| [4.7.6](#476-photometric-stereo) Photometric stereo | 1 | 1 | Speed and size |
| [4.8](#48-specialist-cameras) Specialist cameras | – | 1 | High speed cameras |
| [5.4](#54-resolution-and-optics-sizing) Resolution and optics sizing | 1 | – | Pixels per feature |
| [5.5](#55-lens-types) Lens types | – | 2 | Standard resolution fixed focal (entocentric); High resolution fixed focal |
| [8.2](#82-classification) Classification | 1 | – | Data guidance (indicative) |
| [8.6](#86-ocr-and-code-reading) OCR and code reading | 1 | – | Print and code grading standards |
| [8.7](#87-anomaly-detection-unsupervised-and-semi-supervised) Anomaly detection (unsupervised and semi supervised) | 1 | – | Number of good images for training |
| [8.9](#89-ai-practicalities) AI practicalities | 1 | – | Lifecycle |
| [10.3](#103-camera-interfaces-and-standards) Camera interfaces and standards | 1 | 1 | Real frame rate over the link; Camera Link HS |
| [12.2](#122-dimensional-measurement-and-cmm-style-tasks) Dimensional measurement and CMM style tasks | 2 | – | Traceable calibration; Measurement system analysis |
| [13.1](#131-aerospace-materials-and-how-they-image) Aerospace materials and how they image | 1 | – | Temperature matters for measurement |
| [13.2](#132-defect-types-and-how-to-detect-them) Defect types and how to detect them | 1 | – | Coating and surface treatment issues |
| [13.4](#134-key-technical-challenges-and-how-to-address-them) Key technical challenges and how to address them | 1 | – | Data volume and traceability |
| [13.5](#135-quality-standards-certification-and-validation) Quality standards, certification and validation | 4 | – | Standards and programmes commonly involved; ASTM E1417 and ASTM E3022; AWS D17.1; Customer and prime contractor specifications often add their… |
| [14](#14-non-destructive-testing-ndt-technologies) NDT technologies (introduction) | 1 | – | How the marker is used |
| [14.3.1](#1431-group-a-surface-only) Group A: surface only | 1 | – | Borescope measurement accuracy |
| [14.3.2](#1432-group-b-surface-and-near-surface) Group B: surface and near surface | 1 | – | ACFM depth sizing range |
| [14.3.4](#1434-group-d-whole-part-or-active-flaws) Group D: whole part or active flaws | 1 | – | Nonlinear resonance evidence |
| [14.4](#144-materials-coatings-and-access) Materials, coatings and access | 2 | – | Ultrasound in cast magnesium; Anodising, conversion coats and shot peening |
| [14.7](#147-emerging-ndt-technologies) Emerging NDT technologies | 1 | – | Readiness views |
| [14.8](#148-ndt-standards-qualification-and-safety) NDT standards, qualification and safety | 1 | – | Standards editions |
| [16](#16-cost-complexity-and-maturity) Cost, complexity and maturity | 1 | – | Pricing assumptions |
| [17](#17-performance-summary-indicative) Performance summary (indicative) | – | 3 | TDI line scan; LWIR thermal (microbolometer); High speed cameras |

### 20.3 Team capability mapping template

| Capability | In house status (none, pilot, production) | Equipment or software | Example project | Owner |
|---|---|---|---|---|
| Monochrome and colour area scan | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |
| Polarised imaging | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |
| Line scan | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |
| Hyperspectral and multispectral | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |
| 3D (structured light, laser, stereo, ToF) | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |
| Optical CMM and metrology | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |
| Traditional machine vision | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |
| AI detection, classification, segmentation | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |
| OCR and code reading | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |
| Key point detection and pose | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |
| Anomaly detection and tracking | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |
| Lighting design (coaxial, dome, dark field, backlight, polarised, structured) | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |
| Infrared, UV and thermal imaging | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |
| Telecentric gauging and 2D metrology | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |
| Shape from shading and photometric stereo | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |
| High speed recording and diagnostics | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |
| System integration (PLC, robot, interfaces, PTP) | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |
| Aerospace: robot mounted 3D metrology and GD&T | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |
| Aerospace: AFP and composite layup inspection | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |
| Aerospace: fastener, FOD and assembly verification | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |
| NDT: eddy current and ultrasonics | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |
| NDT: radiography, CT, thermography and shearography | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |
| Aerospace: FPI evaluation, POD studies and validation | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` | `[CONFIRM]` |

[↑ Back to contents](#contents)

---

## 21. Sources

- STEMMER IMAGING, *The Imaging & Vision Handbook*, 2016/17 edition (preview). Used for the v0.2 additions on illumination, optics, cameras, line scan, specialist and 3D cameras, acquisition and interfaces, software tools, computers, cabling and system integration. Product names from the handbook are not reproduced; figures from it are marked **(2016 figure)** where they are likely to have changed.
- Standards information checked for the aerospace section (v0.3): [SAE AS9132B, Data Matrix Quality Requirements for Parts Marking](https://saemobilus.sae.org/content/AS9132B); [EN 9132:2017 (BSI summary)](https://knowledge.bsigroup.com/products/aerospace-series-quality-management-systems-data-matrix-quality-requirements-for-parts-marking); [SAE AS9146, FOD Prevention Program](https://saemobilus.sae.org/content/AS9146); [ASTM E3022, LED UV-A lamps for penetrant and magnetic particle testing](https://store.astm.org/e3022-26.html); [ASTM E2297, UV-A and visible light sources and meters](https://store.astm.org/e2297-23.html).
- NDT principles for section 14 (v0.4): general NDT practice; [EMAT performance and lift-off (open access paper)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC7570755/); [Barkhausen noise and grinding burn (open access paper)](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10004644/); [HSE, industrial radiography](https://www.hse.gov.uk/radiation/ionising/indradiography.htm). Standards are linked where they are used in section 14. Most were checked from public listings and summaries, not full documents.
- Checked for the technical review (v0.5), mostly from public listings, press releases and abstracts, not full standards:
  - Cameras and interfaces: [EMVA 1288 release 4.0](https://www.emva.org/press/new-release-4-0-of-emva-1288-standard-for-camera-characterization/); [GigE Vision 3.0 FAQ (A3)](https://www.automate.org/vision/blogs/gige-vision-3-0-standard-answers-to-frequently-asked-questions-faq); [16K TDI camera at 1 MHz](https://www.teledynevisionsolutions.com/company/news/dalsa/teledyne-unveils-the-first-16k-tdi-line-scan-camera-with-a-1-megahertz-line-rate/); [105 MP global shutter sensor](https://www.vision-systems.com/cameras-accessories/image-sensors/news/55320450/sony-to-release-new-high-speed-high-resolution-sensor); [5.3 MP SWIR sensor](https://www.sony.eu/presscentre/sony-semiconductor-solutions-to-release-swir-image-sensor-for-industrial-applications-with-industry-leading-532-effective-megapixels); [OPC UA for machine vision](https://reference.opcfoundation.org/specs/OPC-40100-1).
  - Codes, metrology and safety: [ISO/IEC 15415:2024](https://www.iso.org/standard/76876.html); [ISO/IEC 15416:2025](https://www.iso.org/standard/83390.html); [ISO/IEC 29158:2025](https://www.iso.org/standard/87123.html); [ISO 10360-13:2021](https://www.iso.org/standard/74957.html) and [DIN note on VDI/VDE 2634](https://www.dinmedia.de/de/norm/din-en-iso-10360-13/341772652); [IEC 60825-1:2014](https://webstore.iec.ch/en/publication/3587).
  - AI: [MVTec AD 2](https://arxiv.org/abs/2503.21622); [AnomalyDINO](https://arxiv.org/abs/2405.14529); [SAM 3](https://github.com/facebookresearch/sam3); [Ultralytics licence](https://www.ultralytics.com/license).
  - Validation: [NASA on the 29 of 29 method](https://ntrs.nasa.gov/citations/20110015149).
  - Regulation and quality: [Machinery Regulation](https://osha.europa.eu/en/legislation/directive/regulation-20231230eu-machinery); [Cyber Resilience Act dates](https://www.freshfields.com/en/our-thinking/blogs/technology-quotient/cyber-resilience-act-reporting-obligations-take-effect-on-11-september-2026-102nzmk); [AI Act changes](https://www.europarl.europa.eu/legislative-train/package-digital-package/file-digital-omnibus-on-ai); [IA9100:2026](https://www.webdisclosure.com/press-release/iaqg-publishes-ia91002026-lWH0SGOxHjO); [mercury lamps in GB](https://www.legislation.gov.uk/uksi/2023/658/made).
- General aerospace NDT, metrology and quality practice.
- General machine vision, metrology and machine learning practice for the remaining content (v0.1). Figures are indicative and need confirmation as listed in section [20](#20-open-items-for-the-team).

[↑ Back to contents](#contents)
