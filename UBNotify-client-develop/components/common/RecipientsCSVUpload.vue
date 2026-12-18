<template>
  <v-row justify="center" no-gutters>
    <v-col>
      <v-dialog v-model="csvUploadDialog" persistent width="70vh">
        <template v-slot:activator="{ on }">
          <v-row>
            <v-col>
              <v-btn elevation="2" color="buttonColor" v-on="on">
                <v-icon class="mr-1"> mdi-plus </v-icon>
                CSV Upload
              </v-btn>
            </v-col>
          </v-row>
        </template>
        <v-form ref="uploadform" lazy-validation>
          <v-card>
            <v-card-title class="darkColor title white--text">
              Recipients CSV Upload
            </v-card-title>
            <v-card-text class="mt-8">
              <v-alert
                v-if="showUploadFileAlert"
                outlined
                prominent
                dense
                text
                color="error"
                border="left"
                class="mt-4"
              >
                <p>Please upload a recipients CSV file</p>
              </v-alert>
              <v-alert
                v-if="showErrorAlert"
                outlined
                prominent
                dense
                text
                color="error"
                border="left"
                class="mt-4"
              >
                <p>Error(s) in file:</p>
                <v-data-iterator :items="errorMessages" hide-default-footer>
                  <template v-slot:default="{ items }">
                    <v-row v-for="(item, i) in items" :key="i">
                      <v-col>
                        {{ 'Row ' + item.row }}{{ ': ' + item.message }}
                      </v-col>
                    </v-row>
                  </template>
                </v-data-iterator>
              </v-alert>
              <v-row no-gutters>
                <v-col>
                  <v-select
                    v-model="routeId"
                    :items="getRoutes"
                    label="Select Campaign"
                    outlined
                    dense
                    background-color="lightColor"
                    color="darkColor"
                    required
                    item-text="name"
                    item-value="id"
                    :disabled="isUploading"
                    :rules="[(v) => !!v || 'Campaign is required']"
                  ></v-select>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col>
                  <v-file-input
                    label="Upload a recipients CSV file"
                    outlined
                    dense
                    background-color="lightColor"
                    color="darkColor"
                    required
                    show-size
                    class="my-input"
                    prepend-icon="mdi-file-delimited-outline"
                    v-model="csvFile"
                    :disabled="isUploading"
                  ></v-file-input>
                </v-col>
              </v-row>
              <v-row v-if="isUploading" align-content="center" justify="center">
                <v-col class="subtitle-1 text-center" cols="12">
                  Uploading file contents
                </v-col>
                <v-col cols="9">
                  <v-progress-linear
                    color="deep-purple accent-4"
                    indeterminate
                    rounded
                    height="6"
                  ></v-progress-linear>
                </v-col>
              </v-row>
            </v-card-text>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn
                small
                elevation="2"
                color="buttonColor2"
                dark
                :disabled="isUploading"
                @click="cancel"
              >
                Cancel
              </v-btn>
              <v-btn
                small
                elevation="2"
                color="buttonColor"
                @click.prevent="loadRecipients"
                :disabled="isUploading"
                >Submit
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-form>
      </v-dialog>
    </v-col>
  </v-row>
</template>

<script>
import VuePapaParse from 'vue-papa-parse'
import Vue from 'vue'
import { mapGetters } from 'vuex'

Vue.use(VuePapaParse)

export default {
  name: 'RecipientsCSVUpload',
  data() {
    return {
      csvUploadDialog: false,
      csvFile: null,
      showErrorAlert: false,
      showUploadFileAlert: false,
      errorMessages: [],
      routeId: null,
      isUploading: false,
      config: {
        delimiter: '', // auto-detect
        newline: '', // auto-detect
        quoteChar: '"',
        escapeChar: '"',
        header: true,
        dynamicTyping: false,
        transformHeader: function (h) {
          return h.trim()
        },
        preview: 0,
        encoding: '',
        skipEmptyLines: 'greedy',
        delimitersToGuess: [',', '\t', '|', ';'],
        complete: this.saveRecipients, //callback method name
      },
    }
  },
  computed: {
    ...mapGetters('login', ['getRoutes']),
  },
  methods: {
    /**
     * Form validations
     */
    validateForm() {
      return this.$refs.uploadform.validate()
    },
    /**
     * Close dialog
     */
    cancel() {
      this.csvUploadDialog = false
      this.resetFields()
      this.$emit('refreshCSVUpload')
    },
    /**
     * Parsing of uploaded CSV file
     */
    loadRecipients() {
      //Clear previous messages
      this.showUploadFileAlert = false
      this.showErrorAlert = false
      this.errorMessages = []

      //Validate form fields
      this.validateForm()

      if (this.csvFile == null) {
        this.showUploadFileAlert = true
        return
      }
      //Start parsing
      this.$papa.parse(this.csvFile, this.config)
    },
    /**
     * Callback method which will be called after parsing of csv
     * file gets completed
     */
    async saveRecipients(results, file) {
      // In case of parsing errors
      if (results.errors.length > 0) {
        this.showErrorAlert = true
        this.errorMessages = results.errors
        return
      }

      const recipients = results.data.map((row) => {
        for (let field in row) {
          if (typeof row[field] === 'string') {
            row[field] = row[field].trim()
          }
        }
        return row
      })

      //Uploading starts here
      this.isUploading = true

      const dataObj = {
        routeId: this.routeId,
        recipients: recipients,
      }
      await this.$store.dispatch('login/saveRecipients', dataObj)
      this.resetFields()
      this.$emit('refreshCSVUpload')
    },

    resetFields() {
      this.isUploading = false
      this.csvUploadDialog = false
      this.routeId = null
      this.csvFile = null
      this.showErrorAlert = false
      this.showUploadFileAlert = false
      this.errorMessages = []
    },
  },
}
</script>
