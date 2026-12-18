<template>
  <v-row justify="center" no-gutters>
    <v-col>
      <v-dialog v-model="dialogRoute" persistent max-width="110vh">
        <template v-slot:activator="{ on }">
          <v-row>
            <v-col>
              <v-btn v-if="isEdit" small text color="editBtn" v-on="on">
                <v-icon small color="teal"> mdi-pencil </v-icon> Edit
              </v-btn>
              <v-btn v-else elevation="2" color="buttonColor" v-on="on">
                <v-icon class="mr-1"> mdi-plus </v-icon>
                New Campaign
              </v-btn>
            </v-col>
          </v-row>
        </template>
        <v-card>
          <v-card-title class="darkColor title white--text">
            {{ isEdit ? 'Edit Campaign' : 'New Campaign' }}
          </v-card-title>
          <v-card-text>
            <v-form ref="routeform" lazy-validation>
              <v-row no-gutters>
                <v-col class="mt-8">
                  <v-text-field
                    v-model="route.name"
                    outlined
                    dense
                    background-color="lightColor"
                    color="darkColor"
                    label="Name"
                    required
                    class="my-input"
                    :rules="[(v) => !!v || 'Name is required']"
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col>
                  <v-textarea
                    v-model="route.outgoingMessage"
                    id="outgoingMsgEl"
                    outlined
                    dense
                    background-color="lightColor"
                    label="Outgoing Message Text"
                    class="my-input"
                    rows="4"
                  ></v-textarea>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col class="mb-6">
                  <v-btn
                    small
                    color="buttonColor3"
                    class="elevation-2 white--text font-weight-bold mb-1"
                    @click="setOutgoingMsg(`{firstName} `)"
                  >
                    First Name
                  </v-btn>
                  <v-btn
                    small
                    color="buttonColor3"
                    class="elevation-2 white--text font-weight-bold mb-1"
                    @click="setOutgoingMsg(`{lastName} `)"
                  >
                    Last Name
                  </v-btn>
                  <v-btn
                    small
                    color="buttonColor3"
                    class="elevation-2 white--text font-weight-bold mb-1"
                    @click="setOutgoingMsg(`{amtOwe} `)"
                  >
                    Amount Owe
                  </v-btn>
                  <v-btn
                    small
                    color="buttonColor3"
                    class="elevation-2 white--text font-weight-bold mb-1"
                    @click="setOutgoingMsg(`{phoneNumber} `)"
                  >
                    Phone Number
                  </v-btn>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col cols="12" md="6" sm="12">
                  <v-text-field
                    v-model="route.delay"
                    outlined
                    dense
                    background-color="lightColor"
                    color="darkColor"
                    label="Delay in seconds"
                    class="my-input"
                  ></v-text-field>
                </v-col>
              </v-row>
              <div v-if="isEdit">
                <v-divider></v-divider>
                <v-row no-gutters>
                  <v-col class="text-h6 darkColor--text font-weight-bold my-4">
                    Image upload
                  </v-col>
                </v-row>
                <v-row no-gutters>
                  <v-col cols="12" xl="4" lg="4" md="4" class="pr-2">
                    <v-file-input
                      v-model="route.attachedImage"
                      label="Image Upload"
                      prepend-icon="mdi-paperclip"
                      color="darkColor"
                      class="my-input"
                      outlined
                      show-size
                      dense
                      accept=".jpeg,.jpg,.png,.gif,image/jpeg,image/png,image/gif"
                    >
                      <template v-slot:selection="{ index, text }">
                        <v-chip v-if="index < 2" label small>
                          {{ text }}
                        </v-chip>
                      </template>
                    </v-file-input>
                  </v-col>
                  <v-col cols="12" xl="2" lg="2" md="2" class="mt-2">
                    <v-btn
                      color="buttonColor2"
                      class="elevation-2"
                      small
                      dark
                      @click="uploadRoutePhoto"
                    >
                      Upload
                      <v-icon right dark> mdi-cloud-upload </v-icon>
                    </v-btn>
                  </v-col>
                  <v-col cols="12" xl="6" lg="6" md="6" class="mt-1">
                    <v-img
                      v-if="route.attachedImage && route.attachedImage.url"
                      :src="route.attachedImage.url"
                      min-height="260px"
                      max-width="430"
                    >
                    </v-img>
                  </v-col>
                </v-row>
                <v-row
                  v-if="isUploading"
                  align-content="center"
                  justify="center"
                >
                  <v-col class="subtitle-1 text-center" cols="12">
                    Uploading Photo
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
              </div>
              <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn
                  small
                  color="buttonColor2"
                  dark
                  elevation="2"
                  @click="cancel"
                  >Cancel
                </v-btn>
                <v-btn
                  small
                  elevation="2"
                  color="buttonColor"
                  @click="
                    validateForm() ? (isEdit ? editRoute() : addRoute()) : null
                  "
                  >{{ isEdit ? 'Save' : 'Submit' }}
                </v-btn>
              </v-card-actions>
            </v-form>
          </v-card-text>
        </v-card>
      </v-dialog>
    </v-col>
  </v-row>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  name: 'add-new-route',
  props: {
    isEdit: {
      type: Boolean,
    },
    routeObj: {
      type: Object,
    },
  },
  data: () => ({
    dialogRoute: false,
    isUploading: false,
    route: {},
  }),
  created() {
    if (this.isEdit) {
      this.route = { ...this.routeObj }
    }
  },
  computed: {
    ...mapGetters('login', ['getUser']),
  },
  methods: {
    /**
     * Form validations
     */
    validateForm() {
      return this.$refs.routeform.validate()
    },
    /**
     * Close dialog
     */
    cancel() {
      this.dialogRoute = false
      this.$emit('refreshComponent')
    },
    /**
     * Add placehoder to outgoing message text
     */
    setOutgoingMsg(appendText) {
      let cursor = document.getElementById('outgoingMsgEl').selectionStart

      if (this.route && this.route.outgoingMessage) {
        this.route.outgoingMessage =
          this.route.outgoingMessage.substr(0, cursor) +
          appendText +
          this.route.outgoingMessage.substr(cursor)
      } else {
        this.route.outgoingMessage = appendText
      }
    },
    /**
     * Add new route
     */
    addRoute() {
      this.route['user'] = this.getUser.id
      this.$store.dispatch('login/addRoute', this.route)
      this.dialogRoute = false
      this.$emit('refreshComponent')
    },
    /**
     * Edit route
     */
    async editRoute() {
      this.$store.dispatch('login/editRoute', this.route)
      this.dialogRoute = false
    },
    /**
     * Upload route photo
     */
    async uploadRoutePhoto() {
      if (this.route && !this.route.attachedImage) {
        return
      }
      this.isUploading = true
      const response = await this.$store.dispatch(
        'login/uploadRoutePhoto',
        this.route
      )
      if (response && response != 400) {
        this.route = response
      }
      this.isUploading = false
    },
  },
}
</script>
