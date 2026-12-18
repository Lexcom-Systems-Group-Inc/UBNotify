<template>
  <div>
    <v-sheet min-height="85vh" rounded="lg">
      <v-row min-height="50vh" align="center" justify="center">
        <v-col cols="4" class="mt-16">
          <v-alert outlined prominent dense text color="info" border="left">
            We are still working on this request and your approval is still
            pending.
          </v-alert>
        </v-col>
      </v-row>
    </v-sheet>
  </div>
</template>

<script>
export default {
  layout: 'landing-page',
}
</script>
