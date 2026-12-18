<template>
  <div>
    <v-sheet min-height="85vh" rounded>
      <v-row>
        <v-col cols="6">
          <p class="text-h4 font-weight-medium">Recipients</p>
        </v-col>
        <v-col>
          <div class="float-right">
            <v-btn href="recipients.csv" outlined color="buttonColor2">
              <v-icon color="buttonColor2"> mdi-file-delimited-outline </v-icon>
              CSV Sample
            </v-btn>
          </div>
        </v-col>
        <v-col>
          <div class="float-right">
            <RecipientsCSVUpload
              :key="csvUploadKey"
              @refreshCSVUpload="refreshCSVUpload"
            />
          </div>
        </v-col>
        <v-col>
          <div class="float-right">
            <AddRecipient
              :key="addRecipientKey"
              @refreshComponent="refreshComponent"
            />
          </div>
        </v-col>
      </v-row>
      <v-row>
        <v-col> <RecipientsList /> </v-col>
      </v-row>
    </v-sheet>
  </div>
</template>

<script>
import AddRecipient from '~/components/recipients/AddRecipient'
import RecipientsList from '~/components/recipients/RecipientsList'
import RecipientsCSVUpload from '~/components/common/RecipientsCSVUpload'

export default {
  layout: 'landing-page',
  components: {
    AddRecipient,
    RecipientsList,
    RecipientsCSVUpload,
  },
  data() {
    return {
      addRecipientKey: 1,
      csvUploadKey: 1,
    }
  },
  methods: {
    refreshComponent: function () {
      this.addRecipientKey++
    },
    refreshCSVUpload: function () {
      this.csvUploadKey++
    },
  },
}
</script>
