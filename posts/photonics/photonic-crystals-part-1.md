---
title: "بلورهای فوتونی، بخش اول | چطور می‌توان مسیر نور را کنترل کرد؟"
title_en: "Photonic Crystals, Part I | How Can We Control the Path of Light?"
date: 2026-12-18
summary: "چطور می‌شود با کنار هم چیدن لایه‌های شفاف، جلوی عبور بعضی رنگ‌های نور را گرفت؟ برای پیدا کردن پاسخ، از آرایش اتم‌ها در بلور شروع می‌کنیم و به شکاف نواری فوتونی می‌رسیم."
summary_en: "How can layers of transparent materials be arranged to prevent certain colours of light from propagating? We begin with the atomic structure of ordinary crystals and build toward the photonic band gap."
draft: false
bilingual: true
keywords:
  - photonic crystals
  - photonic band gap
  - periodic dielectric structures
  - optical wave propagation
  - one-dimensional photonic crystal
  - Reza Dayhool
paper_doi: "10.1016/j.ijleo.2019.02.140"
paper_url: "https://doi.org/10.1016/j.ijleo.2019.02.140"
---

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  "headline": "بلورهای فوتونی، بخش اول | چطور می‌توان مسیر نور را کنترل کرد؟",
  "alternateName": "Photonic Crystals, Part I | How Can We Control the Path of Light?",
  "description": "A bilingual introduction to periodic structures, photonic band gaps, and one-dimensional photonic crystals.",
  "datePublished": "2026-12-18",
  "inLanguage": ["fa", "en"],
  "author": {
    "@type": "Person",
    "name": "Reza Dayhool",
    "url": "https://dayhooltech.ir/",
    "sameAs": [
      "https://github.com/rezadtech",
      "https://www.linkedin.com/in/rezadayhool/"
    ]
  },
  "keywords": [
    "photonic crystals",
    "photonic band gap",
    "periodic dielectric structures",
    "optical wave propagation",
    "one-dimensional photonic crystal",
    "Reza Dayhool"
  ],
  "citation": {
    "@type": "ScholarlyArticle",
    "name": "New method to improve bit-rate of all-optical logic gate based on 2D photonic crystal",
    "author": [
      {"@type": "Person", "name": "Reza Dayhool"},
      {"@type": "Person", "name": "Alireza Maleki Javan"}
    ],
    "isPartOf": {"@type": "Periodical", "name": "Optik"},
    "volumeNumber": "183",
    "pageStart": "591",
    "pageEnd": "594",
    "datePublished": "2019",
    "identifier": "https://doi.org/10.1016/j.ijleo.2019.02.140",
    "url": "https://doi.org/10.1016/j.ijleo.2019.02.140"
  }
}
</script>

<section class="language-panel" lang="fa" dir="rtl" data-language-panel="fa" markdown="1">

در مدارهای الکترونیکی، سیم‌ها مسیر جریان را مشخص می‌کنند و ترانزیستورها به ما امکان می‌دهند جریان را کنترل کنیم. در مدارهای نوری هم با مسئله‌ای مشابه روبه‌رو هستیم. اگر بخواهیم نور در مسیری خاص پیش برود یا فقط بعضی رنگ‌ها از بخشی از مدار عبور کنند، از چه ساختاری می‌توانیم استفاده کنیم؟

یکی از پاسخ‌ها **بلور فوتونی** است. برای اینکه ببینیم این ساختار چطور کار می‌کند، بیایید اول به حرکت الکترون‌ها در یک بلور معمولی نگاه کنیم.

## الکترون در بلور با چه الگویی روبه‌رو می‌شود؟

یک ردیف اتم را تصور کنید که با فاصله‌های مساوی کنار هم قرار گرفته‌اند. اگر از یک اتم به اتم بعدی برویم، دوباره همان آرایش را در اطرافمان می‌بینیم. به الگوی منظمی که جای اتم‌ها یا گروه‌های اتمی را در بلور مشخص می‌کند، **شبکهٔ بلوری** می‌گوییم.

حالا فرض کنید انرژی پتانسیل یک الکترون را در نقطه‌های مختلف این ردیف اندازه بگیریم. در مدل سادهٔ شکل زیر، انرژی در نزدیکی هر اتم کمتر است و بین دو اتم بالا می‌رود. با رسیدن به اتم بعدی، همین الگو تکرار می‌شود. فیزیک‌دان‌ها به این الگوی تکرارشونده در فضا **پتانسیل تناوبی** (Periodic Potential) می‌گویند.

![منحنی انرژی پتانسیل در نزدیکی هر یک از پنج اتم پایین می‌آید و به فاصلهٔ یک دوره تکرار می‌شود.](photonic-crystals-1/potential.svg)

**شکل ۱.** محور افقی مکان را نشان می‌دهد. فاصلهٔ دو فرورفتگی پیاپی، یک دوره است. ارتفاع منحنی در هر نقطه نشان می‌دهد الکترون در آن مکان چقدر انرژی پتانسیل دارد.

## چرا اتم‌ها مدام مسیر الکترون را عوض نمی‌کنند؟

در نگاه اول شاید انتظار داشته باشیم الکترون در مسیرش مرتب به اتم‌ها برخورد کند و از مسیر منحرف شود. پس چرا الکترون‌ها در یک بلور رسانا می‌توانند تا مسافت زیادی پیش بروند؟

برای پاسخ باید رفتار موجی الکترون را در نظر بگیریم. در یک شبکهٔ کاملاً منظم، موج‌هایی که از اتم‌های مختلف پراکنده می‌شوند، روی هم می‌افتند. در بعضی جهت‌ها یکدیگر را تقویت می‌کنند و در بعضی جهت‌ها اثر هم را از بین می‌برند. در نتیجه، بعضی موج‌های الکترونی می‌توانند در سراسر بلور پیش بروند، بی‌آنکه در هر قدم به جهتی تصادفی منحرف شوند. ناخالصی‌ها و نقص‌های بلور می‌توانند این نظم را به هم بزنند.

## شکاف نواری چیست؟

فرض کنید یک جهت مشخص را در بلور انتخاب کرده‌ایم. اگر انرژی الکترون را تغییر دهیم، ممکن است به بازه‌ای از انرژی برسیم که در آن هیچ موج الکترونی نتواند در آن جهت پیش برود. به این بازه **شکاف نواری جهت‌دار** می‌گوییم.

حالا اگر در همان بازهٔ انرژی، انتشار در هیچ جهتی ممکن نباشد، با **شکاف نواری کامل** (Complete Band Gap) روبه‌رو هستیم. برای مثال، در یک نیمه‌رسانای ایده‌آل، بین دو بازهٔ انرژی مجاز به نام‌های «نوار ظرفیت» و «نوار رسانش» چنین شکافی وجود دارد.

آیا می‌توانیم برای نور هم ساختاری بسازیم که بعضی موج‌ها نتوانند در آن پیش بروند؟ برای این کار، اول باید ببینیم نور هنگام ورود به یک ماده چه تغییری می‌کند.

## وقتی نور وارد ماده می‌شود چه اتفاقی می‌افتد؟

نور یک موج الکترومغناطیسی است. میدان الکتریکی نور می‌تواند ابر الکترونیِ اطراف هستهٔ اتم را اندکی جابه‌جا کند. در این حالت، مرکز بار منفی و مرکز بار مثبت کمی از هم فاصله می‌گیرند. به این پدیده **قطبش الکتریکی** می‌گویند.

![در مدل یک اتم، با اعمال میدان به سمت راست، مرکز ابر الکترونی آبی نسبت به هستهٔ مثبت به سمت چپ جابه‌جا می‌شود.](photonic-crystals-1/dielectric.svg)

**شکل ۲.** شکل سمت راست اتم‌ها را بدون میدان نشان می‌دهد. در سمت چپ، میدان الکتریکی باعث جابه‌جایی نسبی بارها شده است. برای دیده شدن این اثر، مقدار جابه‌جایی را بزرگ‌تر از اندازهٔ واقعی رسم کرده‌ایم.

**ثابت دی‌الکتریک نسبی** معیاری برای مقایسهٔ پاسخ الکتریکی ماده با خلأ است. این پاسخ می‌تواند به فرکانس بستگی داشته باشد. به همین دلیل، وقتی دربارهٔ نور صحبت می‌کنیم، مقدار آن را در فرکانس همان نور در نظر می‌گیریم.

در بیشتر مواد شفاف و غیرمغناطیسی، هرچه این مقدار بیشتر باشد، **ضریب شکست** هم بیشتر است. یعنی قله‌های موج نور در آن ماده آهسته‌تر پیش می‌روند.

## چطور از دو مادهٔ شفاف یک بلور فوتونی بسازیم؟

دو مادهٔ شفاف با ضریب شکست متفاوت را در نظر بگیرید. یک لایه از مادهٔ A و یک لایه از مادهٔ B روی هم بگذارید و همین جفت را چند بار تکرار کنید. حالا نور در مسیر عبور از لایه‌ها، بارها با همان تغییر ضریب شکست روبه‌رو می‌شود. این ساده‌ترین نمونهٔ یک **بلور فوتونی** (Photonic Crystal) است.

![لایه‌های آبی تیره و فیروزه‌ای با ضریب شکست متفاوت به صورت جفت‌های تکراری کنار هم قرار گرفته‌اند.](photonic-crystals-1/layers.svg)

**شکل ۳.** هر جفت لایهٔ A و B یک دوره را می‌سازد. چون الگو فقط در یک راستا تکرار می‌شود، به این ساختار بلور فوتونی یک‌بعدی می‌گوییم.

هر بار که نور از مرز دو لایه می‌گذرد، بخشی از آن بازتاب پیدا می‌کند. اگر ضخامت لایه‌ها را درست انتخاب کنیم، برای بعضی طول‌موج‌ها قله‌های موج‌های بازتابی هم‌زمان به هم می‌رسند و یکدیگر را تقویت می‌کنند. با تکرار لایه‌ها، بخش بزرگی از نور در آن بازه بازمی‌گردد. به همین دلیل می‌توان از چندین لایهٔ شفاف، آینه‌ای ساخت که بعضی رنگ‌ها را خیلی خوب بازتاب می‌دهد.

## شکاف نواری فوتونی چه فرقی با شکاف الکترونی دارد؟

برای الکترون‌ها از بازهٔ انرژی صحبت کردیم. برای نور، معمولاً می‌پرسیم کدام **فرکانس‌ها** می‌توانند در یک جهت مشخص منتشر شوند. بازه‌ای از فرکانس‌ها که در آن نور نمی‌تواند در آن جهت در بلور ایده‌آل پیش برود، **شکاف نواری فوتونی** (Photonic Band Gap) نام دارد.

فرض کنید فرکانس نور را ثابت نگه داریم و فقط جهت انتشار را عوض کنیم. اگر با تغییر جهت، راهی برای انتشار نور پیدا شود، شکاف جهت‌دار است. اگر در سراسر آن بازه هیچ جهتی برای انتشار نور با هیچ‌یک از قطبش‌ها وجود نداشته باشد، شکاف کامل است.

![در شکاف جهت‌دار بعضی مسیرها بازند و در شکاف کامل همهٔ مسیرهای انتشار بسته‌اند.](photonic-crystals-1/gap.svg)

**شکل ۴.** پیکان‌های سبز جهت‌های مجاز و خط‌های قرمز با مانع انتهایی جهت‌های ممنوع را نشان می‌دهند. برای سادگی، تنها چند جهت را رسم کرده‌ایم.

در مثال لایه‌های شفاف، نور ممکن است نتواند عمود بر لایه‌ها پیش برود، اما بتواند در امتداد آن‌ها حرکت کند. پس حتی اگر آینهٔ ما یک رنگ را از روبه‌رو به‌خوبی بازتاب دهد، هنوز نمی‌توانیم نتیجه بگیریم که بلور برای آن رنگ شکاف کامل دارد.

## ارتباط این موضوع با مقالهٔ پژوهشی من

در مقالهٔ پژوهشی منتشرشده در مجلهٔ *Optik*، من و همکارم روشی برای بهبود نرخ بیت یک گیت منطقی تمام‌نوری مبتنی بر بلور فوتونی دوبعدی بررسی کردیم:

**R. Dayhool and A. Maleki Javan, “New method to improve bit-rate of all-optical logic gate based on 2D photonic crystal,” Optik, vol. 183, pp. 591–594 (2019).**

[مشاهدهٔ مقاله از طریق DOI](https://doi.org/10.1016/j.ijleo.2019.02.140)

این یادداشت، مقدمه‌ای مفهومی برای آشنایی با بلورهای فوتونی است و جایگزین جزئیات روش و نتایج مقالهٔ پژوهشی نمی‌شود.

<p class="article-tags"><a href="#photonic-crystals">#بلور_فوتونی</a> <a href="#photonic-band-gap">#شکاف_نواری_فوتونی</a> <a href="#photonics">#فوتونیک</a> <a href="#optical-engineering">#مهندسی_نور</a> <a href="#reza-dayhool">#RezaDayhool</a></p>

</section>

<!-- ENGLISH VERSION -->

<section class="language-panel" lang="en" dir="ltr" data-language-panel="en" hidden markdown="1">

In electronic circuits, wires define the paths taken by electric current, while transistors allow us to control it. Optical circuits face a similar challenge. If we want light to follow a particular path, or allow only certain colours to pass through part of a circuit, what kind of structure can we use?

One answer is a **photonic crystal**. To understand how this structure works, let us first look at how electrons behave inside an ordinary crystal.

## What pattern does an electron encounter in a crystal?

Imagine a row of atoms arranged at equal distances. If we move from one atom to the next, we encounter the same arrangement again. The regular pattern that describes the positions of atoms, or groups of atoms, in a crystal is called a **crystal lattice**.

Now imagine measuring an electron's potential energy at different positions along this row. In the simplified model shown below, the energy is lower near each atom and rises between neighbouring atoms. The same pattern repeats as we reach the next atom. Physicists call this spatially repeating pattern a **periodic potential**.

![The potential-energy curve dips near each of five atoms and repeats after one lattice period.](photonic-crystals-1/potential.svg)

**Figure 1.** The horizontal axis represents position. The distance between two consecutive minima is one period. The height of the curve at each position represents the electron's potential energy there.

## Why do atoms not constantly change an electron's path?

At first, we might expect an electron to collide with atoms repeatedly and be deflected from its path. Why, then, can electrons travel over relatively long distances through a conducting crystal?

To answer this, we need to consider the wave nature of electrons. In a perfectly ordered lattice, waves scattered by different atoms overlap. In some directions they reinforce one another; in others, they cancel one another. As a result, certain electron waves can propagate through the crystal without being randomly deflected at every step. Impurities and lattice defects can disturb this order.

## What is a band gap?

Suppose we choose a particular direction in the crystal. As we change the electron's energy, we may reach an energy interval in which no electron wave can propagate in that direction. This interval is called a **directional band gap**.

If propagation is forbidden in every direction throughout the same energy interval, we have a **complete band gap**. For example, an ideal semiconductor has such a gap between two allowed energy ranges known as the valence band and the conduction band.

Can we build a structure for light in which certain waves are also unable to propagate? To answer that, we first need to understand what happens when light enters a material.

## What happens when light enters a material?

Light is an electromagnetic wave. Its electric field can slightly displace the electron cloud surrounding an atomic nucleus. The centres of negative and positive charge then become separated by a small distance. This phenomenon is called **electric polarization**.

![In the atomic model, an electric field pointing right shifts the blue electron cloud to the left relative to the positive nucleus.](photonic-crystals-1/dielectric.svg)

**Figure 2.** The atoms on the right are shown without an applied field. On the left, the electric field causes a relative displacement of the charges. The displacement is exaggerated to make the effect visible.

The **relative permittivity** measures a material's electric response compared with that of vacuum. This response can depend on frequency. Therefore, when discussing light, we consider the material's relative permittivity at the frequency of that light.

For most transparent, non-magnetic materials, a higher relative permittivity is associated with a higher **refractive index**. In other words, the phase of a light wave propagates more slowly in that material.

## How can two transparent materials form a photonic crystal?

Consider two transparent materials with different refractive indices. Place one layer of material A on top of one layer of material B, and repeat this pair several times. As light travels through the layers, it encounters the same refractive-index changes again and again. This is the simplest example of a **photonic crystal**.

![Dark-blue and cyan layers with different refractive indices are arranged in repeating pairs.](photonic-crystals-1/layers.svg)

**Figure 3.** Each A–B layer pair forms one period. Because the pattern repeats in only one direction, this structure is called a one-dimensional photonic crystal.

Whenever light crosses an interface between two layers, part of it is reflected. If we choose the layer thicknesses appropriately, the reflected waves at certain wavelengths can arrive in phase and reinforce one another. Repeating the layers allows a large portion of light within that wavelength range to be reflected. This is how a stack of transparent layers can act as a mirror that strongly reflects selected colours.

## How is a photonic band gap different from an electronic band gap?

For electrons, we discussed an interval of energy. For light, we usually ask which **frequencies** can propagate in a particular direction. A frequency range in which light cannot propagate through an ideal crystal in that direction is called a **photonic band gap**.

Imagine keeping the light frequency fixed while changing only its propagation direction. If light can find a direction in which it can still propagate, the gap is directional. If no propagation direction is available anywhere in that frequency range, for either polarization, the gap is complete.

![Some propagation directions remain open in a directional gap, while all directions are blocked in a complete gap.](photonic-crystals-1/gap.svg)

**Figure 4.** Green arrows represent allowed directions, while red lines ending in barriers represent forbidden directions. Only a few directions are drawn for simplicity.

In the layered-material example, light may be unable to propagate perpendicular to the layers while still being able to travel along them. Therefore, even if our mirror reflects a particular colour very effectively at normal incidence, we cannot conclude that the crystal has a complete band gap for that colour.

## How this connects to my research paper

In a paper published in *Optik*, my co-author and I investigated a method for improving the bit rate of an all-optical logic gate based on a two-dimensional photonic crystal:

**R. Dayhool and A. Maleki Javan, “New method to improve bit-rate of all-optical logic gate based on 2D photonic crystal,” Optik, vol. 183, pp. 591–594 (2019).**

[Read the paper via its DOI](https://doi.org/10.1016/j.ijleo.2019.02.140)

This post is a conceptual introduction to photonic crystals. It is not a substitute for the specific method and results presented in the research paper.

<p class="article-tags"><a href="#photonic-crystals">#PhotonicCrystals</a> <a href="#photonic-band-gap">#PhotonicBandGap</a> <a href="#photonics">#Photonics</a> <a href="#optical-engineering">#OpticalEngineering</a> <a href="#reza-dayhool">#RezaDayhool</a></p>

</section>
