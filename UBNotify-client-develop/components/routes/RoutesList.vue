<template>
  <div>
    <v-row>
      <v-col>
        <v-data-table
          :headers="headers"
          :items="getRoutes"
          :items-per-page="15"
          class="elevation-2 lightAmber"
        >
          <template v-slot:[`item.name`]="{ item }">
            <v-row no-gutters>
              <v-col align="left">
                {{ item.name }}
              </v-col>
            </v-row>
          </template>
          <template v-slot:[`item.outgoingMessage`]="{ item }">
            <v-row no-gutters>
              <v-col align="left">
                {{ item.outgoingMessage }}
              </v-col>
            </v-row>
          </template>
          <template v-slot:[`item.id`]="{ item }">
            <v-row no-gutters>
              <v-col>
                <AddRoute
                  :isEdit="true"
                  :routeObj="item"
                  :key="editRouteKey"
                ></AddRoute>
              </v-col>
              <v-col>
                <DeleteDialog
                  title="Delete Campaign?"
                  text="Are you sure you want to delete this Campaign?"
                  :id="item.id"
                  confirmFunction="deleteRoute"
                  @deleteRoute="deleteRoute"
                >
                </DeleteDialog>
              </v-col>
            </v-row>
          </template>
        </v-data-table>
      </v-col>
    </v-row>
  </div>
</template>

<script>
import { mapGetters } from 'vuex'
import AddRoute from '~/components/routes/AddRoute'
import DeleteDialog from '~/components/common/DeleteDialog'

export default {
  components: { AddRoute, DeleteDialog },
  data: () => {
    return {
      editRouteKey: 1,
      headers: [
        {
          text: 'Name',
          value: 'name',
          sortable: false,
          mobile: true,
          width: '20%',
          class: 'darkColor text-subtitle-1 white--text',
        },
        {
          text: 'Outgoing Message',
          value: 'outgoingMessage',
          sortable: false,
          mobile: true,
          width: '45%',
          class: 'darkColor text-subtitle-1 white--text',
        },
        {
          text: 'Delay in seconds',
          value: 'delay',
          sortable: false,
          mobile: true,
          align: 'center',
          width: '15%',
          class: 'darkColor text-subtitle-1 white--text',
        },
        {
          text: 'Actions',
          value: 'id',
          sortable: false,
          mobile: true,
          align: 'center',
          width: '20%',
          class: 'darkColor text-subtitle-1 white--text',
        },
      ],
    }
  },
  computed: {
    ...mapGetters('login', ['getRoutes']),
  },
  methods: {
    /**
     * Delete Route
     */
    deleteRoute(routeId) {
      this.$store.dispatch('login/deleteRoute', routeId)
    },
  },
}
</script>
