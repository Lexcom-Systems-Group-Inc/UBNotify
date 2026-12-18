<template>
  <div>
    <v-row no-gutters>
      <v-col class="mr-4" cols="12" md="3">
        <v-select
          v-model="selectedRouteId"
          :items="getRoutes"
          label="Select Campaign"
          outlined
          dense
          item-text="name"
          item-value="id"
          @change="getRecipientsForRoute"
        ></v-select>
      </v-col>
      <v-col cols="12" md="4">
        <v-text-field
          v-model="searchText"
          outlined
          dense
          rounded
          color="darkColor"
          label="Search Recipients"
        ></v-text-field>
      </v-col>
    </v-row>

    <v-row no-gutters>
      <v-col>
        <v-data-table
          :headers="headers"
          :items="filteredRecipients"
          class="elevation-2 lightAmber"
          dense
          :footer-props="{
            itemsPerPageOptions: [50, 100, 150, 200, -1],
          }"
        >
          <template v-slot:[`item.amtOwe`]="{ item }">
            <v-row>
              <v-col>
                {{ item.amtOwe | toCurrency }}
              </v-col>
            </v-row>
          </template>
          <template v-slot:[`item.isCell`]="{ item }">
            <v-row>
              <v-col>
                {{ item.isCell ? 'Yes' : 'No' }}
              </v-col>
            </v-row>
          </template>

          <template v-slot:[`item.id`]="{ item }">
            <v-row no-gutters>
              <v-col>
                <AddRecipient
                  :isEdit="true"
                  :recipientObj="item"
                  :key="editRecipientKey"
                ></AddRecipient>
              </v-col>
              <v-col>
                <DeleteDialog
                  title="Delete Recipient?"
                  text="Are you sure you want to delete this Recipient?"
                  :id="item.id"
                  confirmFunction="deleteRecipient"
                  @deleteRecipient="deleteRecipient"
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
import AddRecipient from '~/components/recipients/AddRecipient'
import DeleteDialog from '~/components/common/DeleteDialog'

export default {
  components: { AddRecipient, DeleteDialog },
  data: () => {
    return {
      selectedRouteId: null,
      editRecipientKey: 1,
      searchText: null,
      headers: [
        {
          text: 'First Name',
          value: 'firstName',
          sortable: false,
          mobile: true,
          class: 'darkColor text-subtitle-1 white--text',
        },
        {
          text: 'Last Name',
          value: 'lastName',
          sortable: false,
          mobile: true,
          class: 'darkColor text-subtitle-1 white--text',
        },
        {
          text: 'Phone Number',
          value: 'phoneNumber',
          sortable: false,
          mobile: true,
          class: 'darkColor text-subtitle-1 white--text',
        },
        {
          text: 'Is Cell Phone',
          value: 'isCell',
          sortable: false,
          mobile: true,
          width: '15%',
          class: 'darkColor text-subtitle-1 white--text',
        },
        {
          text: 'Amount Owe',
          value: 'amtOwe',
          sortable: false,
          mobile: true,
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
  mounted() {
    this.$store.dispatch('login/clearRecipients')
  },
  computed: {
    ...mapGetters('login', ['getRoutes', 'getRecipients']),
    filteredRecipients: function () {
      let filteredRecipients = []
      if (this.searchText) {
        filteredRecipients = this.getRecipients.filter((recipient) => {
          return (
            recipient.firstName
              .toUpperCase()
              .match(this.searchText.toUpperCase()) ||
            recipient.lastName
              .toUpperCase()
              .match(this.searchText.toUpperCase()) ||
            recipient.phoneNumber
              .toUpperCase()
              .match(this.searchText.toUpperCase())
          )
        })
      } else {
        filteredRecipients = this.getRecipients
      }
      return filteredRecipients
    },
  },
  methods: {
    /**
     * Get Recipients for selected Route
     */
    getRecipientsForRoute: function () {
      this.$store.dispatch('login/getRecipientsForRoute', this.selectedRouteId)
    },
    /**
     * Delete Recipient
     */
    deleteRecipient(recipientId) {
      this.$store.dispatch('login/deleteRecipient', recipientId)
    },
  },
}
</script>
