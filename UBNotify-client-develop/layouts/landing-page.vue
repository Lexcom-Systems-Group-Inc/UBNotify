<template>
  <v-app>
    <Header />
    <v-main>
      <v-container>
        <nuxt />
      </v-container>
    </v-main>
    <Footer />
  </v-app>
</template>

<script>
import Header from '~/components/common/Header'
import Footer from '~/components/common/Footer'
export default {
  components: { Header, Footer },
}
</script>
