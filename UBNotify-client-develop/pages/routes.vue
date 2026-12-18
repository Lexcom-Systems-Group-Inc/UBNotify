<template>
  <div>
    <v-sheet min-height="85vh" rounded>
      <v-row>
        <v-col>
          <p class="text-h4 font-weight-medium">Campaigns</p>
        </v-col>
        <v-col>
          <div class="float-right">
            <AddRoute
              :key="addRouteKey"
              @refreshComponent="refreshComponent"
            ></AddRoute>
          </div>
        </v-col>
      </v-row>
      <v-row>
        <v-col> <RoutesList /> </v-col>
      </v-row>
    </v-sheet>
  </div>
</template>

<script>
import AddRoute from '~/components/routes/AddRoute'
import RoutesList from '~/components/routes/RoutesList'

export default {
  layout: 'landing-page',
  components: { AddRoute, RoutesList },
  data() {
    return { addRouteKey: 1 }
  },
  methods: {
    refreshComponent: function () {
      this.addRouteKey++
    },
  },
}
</script>
