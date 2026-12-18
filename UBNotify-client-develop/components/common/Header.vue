<template>
  <v-app-bar app color="headerBG" dark flat>
    <v-container class="py-0 fill-height">
      <v-row no-gutters>
        <v-col cols="3"><v-toolbar-title>UBNotify</v-toolbar-title></v-col>
        <v-col cols="6">
          <span v-if="getUser.status != 1">
            <v-tabs
              dark
              background-color="headerBG"
              center-active
              grow
              show-arrows
            >
              <v-tabs-slider centered color="lightColor"></v-tabs-slider>
              <v-tab
                to="/dashboard"
                nuxt
                class="text-h6 text-capitalize font-weight-bold"
              >
                Dashboard
              </v-tab>
              <v-tab
                to="/routes"
                nuxt
                class="text-h6 text-capitalize font-weight-bold"
              >
                Campaigns
              </v-tab>
              <v-tab
                to="/recipients"
                nuxt
                class="text-h6 text-capitalize font-weight-bold"
              >
                Recipients
              </v-tab>
            </v-tabs>
          </span>
        </v-col>
        <v-col cols="3" align="right">
          <v-btn class="ma-0 pa-0" color="headerBG" dark @click="signOut">
            Logout
            <v-icon color="red">mdi-export</v-icon>
          </v-btn>
        </v-col>
      </v-row>
    </v-container>
  </v-app-bar>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  data() {
    return {}
  },
  computed: {
    ...mapGetters('login', ['getUser']),
  },
  methods: {
    /**
     * Sign out
     */
    async signOut() {
      await this.$store.dispatch('login/signOut')
      this.$router.push('/')
    },
  },
}
</script>
