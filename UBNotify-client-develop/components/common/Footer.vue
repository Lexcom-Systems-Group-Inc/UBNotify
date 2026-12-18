<template>
  <v-footer dark padless absolute app>
    <v-card flat tile class="footerBG white--text text-center" width="100%">
      <v-card-text class="white--text">
        <div v-html="getSettings.footerText"></div>
      </v-card-text>
    </v-card>
  </v-footer>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  computed: {
    ...mapGetters('login', ['getSettings']),
  },
}
</script>
