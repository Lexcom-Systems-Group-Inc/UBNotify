<template>
  <div>
    <v-sheet min-height="85vh" rounded="lg">
      <v-row>
        <v-col cols="7">
          <p class="text-h4 font-weight-medium">Dashboard</p>
        </v-col>
      </v-row>
      <v-row>
        <v-col cols="7">
          <p class="text-h6 font-weight-medium">Send bulk SMS</p>
        </v-col>
      </v-row>
      <v-row class="my-0">
        <v-col cols="12" md="4" sm="12" class="py-0">
          <v-select
            v-model="route"
            :items="getRoutes"
            label="Select Campaign"
            outlined
            dense
            color="darkColor"
            item-text="name"
            :disabled="isSendingSMS"
            return-object
            @change="getJobHistory"
          ></v-select>
        </v-col>
      </v-row>
      <v-row v-if="route" class="my-0">
        <v-col cols="12" md="7" sm="12" class="py-0">
          <v-textarea
            v-model="route.outgoingMessage"
            outlined
            dense
            background-color="lightColor"
            label="Outgoing Message Text"
            class="my-input"
            rows="3"
            readonly
          ></v-textarea>
        </v-col>
        <v-col v-if="route != null" md="2" sm="12">
          <v-btn
            elevation="2"
            color="buttonColor"
            :disabled="isSendingSMS"
            @click="confirmSendSMS"
          >
            Send SMS
          </v-btn>
        </v-col>
        <v-col md="3" sm="12">
          <v-row v-if="isSendingSMS" align-content="center" justify="center">
            <v-col class="subtitle-1 text-center mt-0" cols="12">
              Sending SMS messages
            </v-col>
            <v-col>
              <v-progress-linear
                color="deep-purple accent-4"
                indeterminate
                rounded
                height="6"
              ></v-progress-linear>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
      <v-row v-if="route != null" justify="center" class="mx-1 my-0">
        <v-expansion-panels accordion focusable hover>
          <v-expansion-panel v-for="(item, i) in getRouteJobHistory" :key="i">
            <v-expansion-panel-header color="lightColor">
              <v-row>
                <v-col cols="12" md="2" sm="12">
                  <strong> {{ `Job #: ` }}</strong>
                  {{ getRouteJobHistory.length - i }}
                </v-col>
                <v-col cols="12" md="3" sm="12">
                  <strong>{{ `Started: ` }}</strong>
                  {{ item.startTime | moment }}
                </v-col>
                <v-col cols="12" md="3" sm="12">
                  <strong>{{ `Ended: ` }}</strong> {{ item.endTime | moment }}
                </v-col>
                <v-col cols="12" md="4" sm="12">
                  <strong>{{ `Status: ` }}</strong> {{ item.status }}
                </v-col>
              </v-row>
            </v-expansion-panel-header>
            <v-expansion-panel-content color="lightColor">
              <v-data-table
                :headers="headers"
                :items="item.job_items"
                class="elevation-2 lightAmber mt-4"
                dense
              >
                <template v-slot:[`item.sent`]="{ item }">
                  {{ item.sent | moment }}
                </template>

                <template v-slot:[`item.outgoingMsg`]="{ item }">
                  <v-row>
                    <v-col>
                      <v-btn color="blue" small text @click="showMsgSent(item)">
                        View Message
                      </v-btn>
                    </v-col>
                  </v-row>
                </template>
              </v-data-table>
            </v-expansion-panel-content>
          </v-expansion-panel>
        </v-expansion-panels>
        <v-dialog v-model="showConfirmDialog" persistent width="70vh">
          <v-card>
            <v-card-title class="darkColor title white--text">
              Send SMS confirmation
            </v-card-title>
            <v-card-text class="text-subtitle-1 font-weight-bold mt-4">
              <v-row no-gutters>
                <v-col v-if="getRecipients.length > 0">
                  {{
                    `This will send out the requested SMS message to ${getRecipients.length} recipients.`
                  }}
                  <p>Are you sure you wish to send now?</p>
                </v-col>
                <v-col v-else> Please add recipient(s) to this route </v-col>
              </v-row>
            </v-card-text>
            <v-card-actions>
              <v-spacer></v-spacer>
              <v-btn
                small
                color="buttonColor2"
                dark
                elevation="2"
                @click="showConfirmDialog = false"
                >Cancel
              </v-btn>
              <v-btn
                v-if="getRecipients.length > 0"
                small
                elevation="2"
                color="buttonColor"
                @click="sendSMS"
              >
                Confirm
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-dialog>
        <v-dialog v-model="showOutgoingMsg" persistent width="50vh">
          <v-card>
            <v-card-title class="darkColor title white--text">
              <v-row no-gutters>
                <v-col>Message Sent</v-col>
                <v-col align="right">
                  <v-icon color="red" @click="closeMsgDialog">
                    mdi-close
                  </v-icon>
                </v-col>
              </v-row>
            </v-card-title>
            <v-card-text class="mt-4">
              <v-row v-if="outgoingMsgObj">
                <v-col>
                  <v-img
                    v-if="outgoingMsgObj.attachedImage"
                    :src="outgoingMsgObj.attachedImage.url"
                    min-height="260px"
                  />
                  <p
                    class="my-4"
                    v-html="
                      outgoingMsgObj.outgoingMsg.replace(
                        /(?:\r\n|\r|\n)/g,
                        '<br />'
                      )
                    "
                  ></p>
                </v-col>
              </v-row>
            </v-card-text>
          </v-card>
        </v-dialog>
      </v-row>
    </v-sheet>
  </div>
</template>

<script>
import moment from 'moment'
import { mapGetters } from 'vuex'

export default {
  layout: 'landing-page',
  computed: {
    ...mapGetters('login', [
      'getRoutes',
      'getRouteJobHistory',
      'getRecipients',
    ]),
  },
  data: () => ({
    route: null,
    isSendingSMS: false,
    showOutgoingMsg: false,
    showConfirmDialog: false,
    outgoingMsgObj: null,
    headers: [
      {
        text: 'To',
        value: 'toPhone',
        sortable: false,
        mobile: true,
        class: 'darkColor text-subtitle-1 white--text',
      },
      {
        text: 'From',
        value: 'fromPhone',
        sortable: false,
        mobile: true,
        class: 'darkColor text-subtitle-1 white--text',
      },
      {
        text: 'Sent',
        value: 'sent',
        sortable: false,
        mobile: true,
        class: 'darkColor text-subtitle-1 white--text',
      },
      {
        text: 'Message Sent',
        value: 'outgoingMsg',
        sortable: false,
        mobile: true,
        class: 'darkColor text-subtitle-1 white--text',
      },
      {
        text: 'Status',
        value: 'status',
        sortable: false,
        mobile: true,
        class: 'darkColor text-subtitle-1 white--text',
        width: '45%',
      },
    ],
  }),
  created() {
    this.$store.dispatch('login/getRoutes')
  },
  filters: {
    moment: function (date) {
      return moment(date).format('MMMM Do YYYY, h:mm a')
    },
  },
  methods: {
    /**
     * Get job history for the selected Route
     */
    async getJobHistory() {
      await this.$store.dispatch('login/getRouteJobHistory', this.route.id)
    },
    async confirmSendSMS() {
      await this.$store.dispatch('login/getRecipientsForRoute', this.route.id)
      this.showConfirmDialog = true
    },
    /**
     * Send SMS for selected route
     */
    sendSMS: async function () {
      this.showConfirmDialog = false
      this.isSendingSMS = true
      await this.$store.dispatch('login/sendSMS', this.route.id)
      this.isSendingSMS = false
    },
    showMsgSent(message) {
      this.showOutgoingMsg = true
      this.outgoingMsgObj = message
    },
    closeMsgDialog() {
      this.showOutgoingMsg = false
      this.outgoingMsgObj = null
    },
  },
}
</script>
