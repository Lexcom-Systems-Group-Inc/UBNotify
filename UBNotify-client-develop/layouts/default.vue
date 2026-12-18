<template>
  <v-app>
    <v-main>
      <v-container fill-height fluid pa-0>
        <nuxt />
      </v-container>
    </v-main>
    <Footer />
  </v-app>
</template>

<script>
import Footer from '~/components/common/Footer'

export default {
  components: { Footer },
}
</script>
