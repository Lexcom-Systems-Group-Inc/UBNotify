<template>
  <v-row justify="center" no-gutters>
    <v-col>
      <v-dialog v-model="deleteDialog" persistent width="40vh">
        <template v-slot:activator="{ on }">
          <v-row>
            <v-col>
              <v-btn color="deleteBtn" small text v-on="on">
                <v-icon small color="red"> mdi-delete-forever </v-icon> Delete
              </v-btn>
            </v-col>
          </v-row>
        </template>
        <v-card>
          <v-card-title class="darkColor title white--text">
            {{ title }}
          </v-card-title>
          <v-card-text class="mt-4">
            {{ text }}
          </v-card-text>
          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn
              small
              color="buttonColor2"
              dark
              elevation="2"
              @click="deleteDialog = false"
            >
              Cancel
            </v-btn>
            <v-btn
              small
              elevation="2"
              color="buttonColor"
              @click="callParentFunction()"
              >Confirm
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>
    </v-col>
  </v-row>
</template>

<script>
export default {
  name: 'delete-dialog',
  props: {
    title: {
      type: String,
      required: true,
    },
    text: {
      type: String,
      required: true,
    },
    id: {
      type: String,
      required: true,
    },
    confirmFunction: {
      type: String,
      required: true,
    },
  },
  data: () => ({
    deleteDialog: false,
  }),
  methods: {
    /*
     * Call function on the parent template to delete record
     */
    callParentFunction() {
      this.$emit(this.confirmFunction, this.id)
      this.deleteDialog = false
    },
  },
}
</script>
