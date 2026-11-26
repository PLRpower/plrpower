<template>
  <div class="selection:bg-accent selection:text-black">
    <Hero />
    
    <AboutSection />
    <ProjectsSection />
    <ExperienceSection />
    <EducationSection />
    <SkillsSection />
    <AwardsSection />
    <ContactSection />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';

// ─── SEO ───────────────────────────────────────────────────────────

useSeoMeta({
  title: 'Paul Thomas — Machine Learning & AI Engineer | CS Student & Researcher',
  description: 'CS engineering student & Machine Learning / AI research apprentice at LINEACT Laboratory specializing in deep learning, computer vision, and Federated Learning. Seeking an international internship for 2027.',
  keywords: 'Paul Thomas, Machine Learning Engineer, AI Engineer, Deep Learning, Computer Vision, Federated Learning, PyTorch, Researcher, Student, Internship, LINEACT Laboratory, Apprentice',
  ogTitle: 'Paul Thomas — Machine Learning & AI Engineer | CS Student & Researcher',
  ogDescription: 'CS engineering student & Machine Learning / AI research apprentice at LINEACT Laboratory specializing in deep learning, computer vision, and Federated Learning. Seeking an international internship for 2027.',
  ogImage: '/images/og-image.webp',
  twitterCard: 'summary_large_image',
});

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: 'Paul Thomas',
        jobTitle: 'Machine Learning & AI Engineering Apprentice & CS Student',
        description: 'CS engineering student and apprentice researcher at LINEACT Laboratory specializing in Machine Learning, Artificial Intelligence, Computer Vision, and Federated Learning.',
        url: 'https://pthomas.fr',
        sameAs: [
          'https://github.com/PLRpower',
          'https://www.linkedin.com/in/paul-thomas-cs/'
        ],
        knowsAbout: [
          'Machine Learning',
          'Artificial Intelligence',
          'Deep Learning',
          'Computer Vision',
          'Federated Learning',
          'Edge AI'
        ],
        worksFor: {
          '@type': 'ResearchOrganization',
          name: 'LINEACT Research Laboratory'
        },
        alumniOf: {
          '@type': 'EducationalOrganization',
          name: 'CESI Graduate School of Engineering'
        }
      })
    }
  ]
});

onMounted(() => {
  if (import.meta.client && !window.location.hash) {
    window.scrollTo(0, 0);
  }
});
</script>

