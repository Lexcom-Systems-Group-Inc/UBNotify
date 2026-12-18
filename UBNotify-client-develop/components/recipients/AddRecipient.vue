<template>
  <v-row justify="center" no-gutters>
    <v-col>
      <v-dialog v-model="dialogRecipient" persistent width="65vh">
        <template v-slot:activator="{ on }">
          <v-row>
            <v-col>
              <v-btn v-if="isEdit" small text color="editBtn" v-on="on">
                <v-icon small color="teal"> mdi-pencil </v-icon> Edit
              </v-btn>
              <v-btn v-else elevation="2" color="buttonColor" v-on="on">
                <v-icon class="mr-1"> mdi-plus </v-icon>
                New Recipient
              </v-btn>
            </v-col>
          </v-row>
        </template>
        <v-card>
          <v-card-title class="darkColor title white--text">
            {{ isEdit ? 'Edit Recipient' : 'New Recipient' }}
          </v-card-title>
          <v-card-text>
            <v-form ref="recipientform" lazy-validation>
              <v-row no-gutters>
                <v-col class="mt-8">
                  <v-select
                    v-model="recipient.route"
                    :items="getRoutes"
                    label="Select Campaign"
                    outlined
                    dense
                    background-color="lightColor"
                    color="darkColor"
                    required
                    item-text="name"
                    item-value="id"
                    :readonly="isEdit"
                    :rules="[(v) => !!v || 'Campaign is required']"
                  ></v-select>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col>
                  <v-text-field
                    v-model="recipient.firstName"
                    outlined
                    dense
                    background-color="lightColor"
                    color="darkColor"
                    label="First Name"
                    required
                    class="my-input"
                    :rules="[(v) => !!v || 'First name is required']"
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col>
                  <v-text-field
                    v-model="recipient.lastName"
                    outlined
                    dense
                    background-color="lightColor"
                    color="darkColor"
                    label="Last Name"
                    required
                    class="my-input"
                    :rules="[(v) => !!v || 'Last name is required']"
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col cols="9" class="mr-2">
                  <v-text-field
                    v-model="recipient.phoneNumber"
                    outlined
                    dense
                    background-color="lightColor"
                    color="darkColor"
                    label="Phone Number"
                    required
                    class="my-input"
                    :rules="[(v) => !!v || 'Phone Number is required']"
                  ></v-text-field>
                </v-col>
                <v-col>
                  <v-switch
                    class="mt-0"
                    dense
                    v-model="recipient.isCell"
                    color="darkColor"
                    label="Is Cell"
                  ></v-switch>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col>
                  <v-text-field
                    v-model="recipient.amtOwe"
                    outlined
                    dense
                    background-color="lightColor"
                    color="darkColor"
                    label="Amount Owe"
                    prefix="$"
                    class="my-input"
                    :rules="[
                      (v) =>
                        /^[0-9]\d*(\.\d+)?$/.test(v) ||
                        'Amount owe must be valid',
                    ]"
                  ></v-text-field>
                </v-col>
              </v-row>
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
                    validateForm()
                      ? isEdit
                        ? editRecipient()
                        : addRecipient()
                      : null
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
  name: 'add-new-recipient',
  props: {
    isEdit: {
      type: Boolean,
    },
    recipientObj: {
      type: Object,
    },
  },
  data: () => ({
    dialogRecipient: false,
    recipient: {},
  }),
  created() {
    if (this.isEdit) {
      this.recipient = { ...this.recipientObj }
    }
  },
  computed: {
    ...mapGetters('login', ['getUser', 'getRoutes']),
  },
  methods: {
    /**
     * Form validations
     */
    validateForm() {
      return this.$refs.recipientform.validate()
    },
    /**
     * Close dialog
     */
    cancel() {
      this.dialogRecipient = false
      this.$emit('refreshComponent')
    },
    /**
     * Add new recipient
     */
    addRecipient() {
      this.$store.dispatch('login/addRecipient', this.recipient)
      this.dialogRecipient = false
      this.$emit('refreshComponent')
    },
    /**
     * Edit recipient
     */
    async editRecipient() {
      this.$store.dispatch('login/editRecipient', this.recipient)
      this.dialogRecipient = false
    },
  },
}
</script>
