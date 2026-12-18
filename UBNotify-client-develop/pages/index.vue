<template>
  <v-layout
    align-center
    justify-center
    class="title white--text"
    :style="{ backgroundImage: createBackgroundString }"
  >
    <v-card
      light
      class="elevation-12 mx-auto my-auto"
      max-width="95vh"
      min-height="55vh"
    >
      <v-card-title
        :class="
          getSettings &&
          getSettings.CompanyLogoBG &&
          getSettings.CompanyLogoBG.toLowerCase() == 'dark'
            ? 'darkColor'
            : 'lightColor'
        "
      >
        <v-img :src="companyLogoURL" max-width="12vh" max-height="4vh"> </v-img>
      </v-card-title>
      <v-card-text>
        <v-row>
          <v-col cols="6" class="mt-5">
            <div v-html="getSettings.welcomeText"></div>
          </v-col>
          <v-divider inset vertical> </v-divider>
          <v-col v-if="signInDisplay">
            <v-form ref="signInform" lazy-validation>
              <v-alert
                v-if="signInError"
                outlined
                prominent
                dense
                dismissible
                text
                color="error"
                border="left"
                class="mt-4"
              >
                The username and password does not match any account.
              </v-alert>

              <v-row no-gutters>
                <v-col class="title mt-4">
                  <p class="text-center">Sign In</p>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col align="center">
                  <v-text-field
                    v-model="username"
                    outlined
                    dense
                    background-color="lightColor"
                    color="darkColor"
                    label="Username"
                    required
                    class="my-input"
                    :rules="[(v) => !!v || 'Username is required']"
                    @keydown.enter.prevent="signIn"
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col align="center">
                  <v-text-field
                    v-model="password"
                    outlined
                    dense
                    append-icon="mdi-eye"
                    background-color="lightColor"
                    color="darkColor"
                    label="Password"
                    type="password"
                    required
                    class="my-input"
                    :rules="[(v) => !!v || 'Password is required']"
                    @keydown.enter.prevent="signIn"
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col align="center" class="mb-8">
                  <v-btn
                    color="buttonColor"
                    elevation="2"
                    block
                    @click="signIn"
                  >
                    Sign In
                  </v-btn>
                </v-col>
              </v-row>
              <v-divider> </v-divider>
              <v-row no-gutters>
                <v-col class="mt-8">
                  <p><strong>New to UBNotify.ca?</strong></p>
                  <v-btn
                    elevation="2"
                    color="buttonColor2"
                    dark
                    block
                    @click.prevent="toggleForms"
                  >
                    Create Account
                  </v-btn>
                </v-col>
              </v-row>
            </v-form>
          </v-col>

          <v-col v-if="!signInDisplay">
            <v-form ref="registerform" lazy-validation>
              <v-alert
                v-if="newAccountCreated"
                outlined
                prominent
                dense
                dismissible
                text
                color="info"
                border="left"
                class="mt-4"
              >
                Congratulations, your account has been created and is pending
                for approval.
              </v-alert>
              <v-alert
                v-if="newAccountError"
                outlined
                prominent
                dense
                dismissible
                text
                color="error"
                border="left"
                class="mt-4"
              >
                Error while creating account, try using different username or
                email address.
              </v-alert>
              <v-row no-gutters>
                <v-col class="title mt-4">
                  <p class="text-center">Create Account</p>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col align="center" class="mr-1">
                  <v-text-field
                    v-model="usernameRegister"
                    outlined
                    dense
                    background-color="lightColor"
                    color="darkColor"
                    label="Username"
                    required
                    class="my-input"
                    :rules="[(v) => !!v || 'Username is required']"
                  ></v-text-field>
                </v-col>
                <v-col align="center" class="ml-1">
                  <v-text-field
                    v-model="passwordRegister"
                    outlined
                    dense
                    append-icon="mdi-eye"
                    background-color="lightColor"
                    color="darkColor"
                    label="Password"
                    type="password"
                    required
                    class="my-input"
                    :rules="[(v) => !!v || 'Password is required']"
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col align="center" class="mr-1">
                  <v-text-field
                    v-model="firstName"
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
                <v-col align="center" class="ml-1">
                  <v-text-field
                    v-model="lastName"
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
                <v-col align="center" class="mr-1">
                  <v-text-field
                    v-model="email"
                    outlined
                    dense
                    background-color="lightColor"
                    color="darkColor"
                    label="Email"
                    append-icon="mdi-email"
                    required
                    class="my-input"
                    :rules="emailRules"
                  ></v-text-field>
                </v-col>
                <v-col align="center" class="ml-1">
                  <v-text-field
                    v-model="phoneNumber"
                    outlined
                    dense
                    background-color="lightColor"
                    color="darkColor"
                    label="Phone Number"
                    append-icon="mdi-cellphone"
                    required
                    class="my-input"
                    :rules="phoneNumberRules"
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col cols="6" align="center" class="mr-1">
                  <v-text-field
                    v-model="location"
                    outlined
                    dense
                    background-color="lightColor"
                    color="darkColor"
                    label="Location"
                    append-icon="mdi-map-marker-radius"
                    required
                    class="my-input"
                    :rules="[(v) => !!v || 'Location is required']"
                  ></v-text-field>
                </v-col>
              </v-row>
              <v-row no-gutters>
                <v-col align="center" class="mb-4">
                  <v-btn
                    color="buttonColor"
                    elevation="2"
                    block
                    @click.prevent="register"
                  >
                    Create Account
                  </v-btn>
                </v-col>
              </v-row>
              <v-divider> </v-divider>
              <v-row no-gutters>
                <v-col class="mt-4">
                  <p><strong>Already have an account?</strong></p>
                  <v-btn
                    elevation="2"
                    color="buttonColor2"
                    dark
                    block
                    @click="toggleForms"
                  >
                    Sign In
                  </v-btn>
                </v-col>
              </v-row>
            </v-form>
          </v-col>
        </v-row>
      </v-card-text>
    </v-card>
  </v-layout>
</template>

<script>
import { mapGetters } from 'vuex'

export default {
  data() {
    return {
      companyLogoURL: null,
      username: null,
      password: null,
      signInDisplay: true,
      usernameRegister: null,
      passwordRegister: null,
      firstName: null,
      lastName: null,
      email: null,
      phoneNumber: null,
      location: null,
      signInError: false,
      newAccountCreated: false,
      newAccountError: false,
      emailRules: [
        (v) => !!v || 'Email is required',
        (v) =>
          /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(
            v
          ) || 'E-mail must be valid',
      ],
      phoneNumberRules: [
        (v) => !!v || 'Phone number is required',
        (v) => /^[0-9]{10}$/.test(v) || 'Phone number must be valid',
      ],
    }
  },
  async created() {
    await this.$store.dispatch('login/getSettings')
    this.companyLogoURL =
      this.$config.axios.browserBaseURL + this.getSettings.companyLogo.url
  },
  computed: {
    ...mapGetters('login', ['getSettings', 'getUser', 'isLoggedIn']),
    createBackgroundString() {
      return `linear-gradient(to right top, #FAFAFA, #E0E0E0, #616161)`
    },
  },
  methods: {
    /**
     * Toggle Sign In and Register screens
     */
    toggleForms() {
      this.signInDisplay = !this.signInDisplay
      this.newAccountCreated = false
      this.newAccountError = false
      this.signInError = false
      this.resetForms()
    },
    /**
     * Verify user credentials
     */
    async signIn() {
      this.signInError = false
      if (!this.$refs.signInform.validate()) {
        return
      }

      //Verify user credentials in database
      await this.$store.dispatch('login/authRequest', {
        username: this.username,
        password: this.password,
      })

      if (this.isLoggedIn) {
        if (this.getUser.status == 1) {
          this.$router.push('/pendingApproval')
        } else {
          this.$router.push('/dashboard')
        }
      } else {
        this.signInError = true
      }
    },
    /**
     * Register a new user
     */
    async register() {
      this.newAccountCreated = false
      this.newAccountError = false

      if (!this.$refs.registerform.validate()) {
        return
      }

      this.newAccountCreated = await this.$store.dispatch(
        'login/registerRequest',
        {
          usernameRegister: this.usernameRegister,
          passwordRegister: this.passwordRegister,
          firstName: this.firstName,
          lastName: this.lastName,
          email: this.email,
          phoneNumber: this.phoneNumber,
          location: this.location,
        }
      )
      if (this.newAccountCreated) {
        this.resetForms()
      } else {
        this.newAccountError = true
      }
    },
    /**
     * Reset form elements and validations
     */
    resetForms() {
      if (this.$refs.signInform) {
        this.$refs.signInform.resetValidation()
        this.$refs.signInform.reset()
      }
      if (this.$refs.registerform) {
        this.$refs.registerform.resetValidation()
        this.$refs.registerform.reset()
      }
    },
  },
}
</script>
