<script setup lang="ts">
import Hero from '../components/home/Hero.vue'
import Terminal from '../components/home/Terminal.vue'
import InstallCommand from '../components/home/InstallCommand.vue'
import CoreFeature3Col from '../components/home/CoreFeature3Col.vue'
import ProductivityGrid from '../components/home/ProductivityGrid.vue'
import HeadingSection3 from '../components/home/HeadingSection3.vue'
import HeadingSection4 from '../components/home/HeadingSection4.vue'
import FeatureToolbar from '../components/home/FeatureToolbar.vue'
import FeatureDevBuild from '../components/home/FeatureDevBuild.vue'
import FeatureCheck from '../components/home/FeatureCheck.vue'
import FeatureTest from '../components/home/FeatureTest.vue'
import FeatureRun from '../components/home/FeatureRun.vue'
import FeaturePack from '../components/home/FeaturePack.vue'
import Fullstack2Col from '../components/home/Fullstack2Col.vue'
import HeroRive from '../components/home/HeroRive.vue'
import Spacer from '../components/shared/Spacer.vue'
</script>

<template>
  <Hero />
  <Terminal />
  <InstallCommand />
  <CoreFeature3Col />
  <ProductivityGrid />
  <section id="features" data-theme="dark" class="bg-primary">
    <HeadingSection4 />
    <FeatureToolbar />
    <FeatureDevBuild />
    <FeatureCheck />
    <FeatureTest />
    <FeatureRun />
    <FeaturePack />
  </section>
  <HeadingSection3 />
  <Fullstack2Col />
  <Spacer />
  <HeroRive />
</template>
