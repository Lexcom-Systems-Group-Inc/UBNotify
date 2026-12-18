export const state = () => ({
  /**
   * Note : If adding any property to state object, make sure to
   * reset that in signout process (mutation AUTH_SIGNOUT)
   */
  token: null,
  settings: null,
  user: {},
  isLoggedIn: false,
  axios: null,
  error: null,
  routes: [],
  recipients: [], //recipients for selected route
  selectedRouteId: null,
  routeJobHistory: [],
})

/**
 * VUEX mutations
 */
export const mutations = {
  SET_SETTINGS(state, settings) {
    state.settings = settings
  },
  //Auth
  AUTH_SUCCESS(state, resp) {
    state.token = resp.token
    state.user = resp.user
    state.isLoggedIn = true
  },
  AUTH_ERROR(state, error) {
    state.error = error
  },
  AUTH_SIGNOUT(state) {
    state.token = null
    state.user = {}
    state.isLoggedIn = false
    state.error = null
    state.routes = []
  },
  SET_USER(state, user) {
    state.user = user
    state.isLoggedIn = true
  },
  SET_ROUTES(state, routes) {
    state.routes = routes
  },
  SET_RECIPIENTS(state, recipients) {
    state.recipients = recipients
  },
  SET_SELECTED_ROUTE_ID(state, routeId) {
    state.selectedRouteId = routeId
  },
  SET_ROUTE_JOB_HISTORY(state, jobHistory) {
    state.routeJobHistory = jobHistory
  },
}

/**
 * VUEX actions
 */
export const actions = {
  /*
   * Get Settings
   */
  async getSettings({ commit }) {
    try {
      const settings = await this.$axios.$get(`/settings`)
      commit('SET_SETTINGS', settings)
    } catch (error) {
      console.log(error)
    }
  },
  /**
   * Verify user credentials and save token in vuex state and localstorage
   */
  async authRequest({ commit }, dataObj) {
    try {
      commit('AUTH_SIGNOUT') // To clear out previous user details, if any

      // verify credentials
      await this.$axios
        .$post(`/auth/local`, {
          identifier: dataObj.username,
          password: dataObj.password,
        })
        .then((response) => {
          //save token in localStorage
          localStorage.setItem('token', `Bearer ${response.jwt}`)
          localStorage.setItem('token-saved-time', new Date().getTime())

          //save token and user details in vuex
          commit('AUTH_SUCCESS', {
            token: response.jwt,
            user: response.user,
          })
        })
        .catch((error) => {
          console.log('Error occurred during Sign In process: ', error)
        })
    } catch (error) {
      commit('AUTH_ERROR', error)
    }
  },
  /**
   * Register a new user
   */
  async registerRequest({ commit }, dataObj) {
    try {
      commit('AUTH_SIGNOUT') // To clear out previous user details, if any

      let isUserRegistered = false

      //register a new user
      await this.$axios
        .$post(`/auth/local/register`, {
          username: dataObj.usernameRegister,
          password: dataObj.passwordRegister,
          firstName: dataObj.firstName,
          lastName: dataObj.lastName,
          email: dataObj.email,
          phoneNumber: dataObj.phoneNumber,
          location: dataObj.location,
        })
        .then((response) => {
          isUserRegistered = true
        })
        .catch((error) => {
          isUserRegistered = false
          console.log('Error occurred during Register user process: ', error)
        })

      return isUserRegistered
    } catch (error) {
      commit('AUTH_ERROR', error)
    }
  },
  /**
   * SignOut user
   */
  async signOut({ commit }) {
    try {
      //Remove token from local storage
      localStorage.removeItem('token')
      localStorage.removeItem('token-saved-time')

      //Reset vuex state
      commit('AUTH_SIGNOUT')
    } catch (error) {
      console.log(error)
      commit('AUTH_ERROR', error)
    }
  },
  /*
   * Get Routes
   */
  async getRoutes({ commit }) {
    try {
      let routes = await this.$axios.$get(`/routes`)
      commit('SET_ROUTES', routes)
    } catch (error) {
      console.log(error)
    }
  },
  /*
   * Add new Route
   */
  async addRoute({ dispatch }, dataObj) {
    try {
      await this.$axios.$post(`/routes`, dataObj)
      //Refresh routes
      dispatch('getRoutes')
    } catch (error) {
      console.log(error)
    }
  },
  /*
   * Edit Route
   */
  async editRoute({ dispatch }, dataObj) {
    try {
      await this.$axios.$put(`/routes/${dataObj.id}`, dataObj)
      //Refresh routes
      dispatch('getRoutes')
    } catch (error) {
      console.log(error)
    }
  },
  /*
   * upload Graphic Invite
   */
  async uploadRoutePhoto({ commit }, dataObj) {
    try {
      let formData = new FormData()
      formData.append('files.photo', dataObj.attachedImage)
      formData.append(
        'data',
        JSON.stringify(
          {
            routeId: dataObj.id,
          },
          null,
          2
        )
      )
      return await this.$axios.$post(`/routes/uploadRoutePhoto`, formData)
    } catch (error) {
      console.log(error)
    }
  },
  /*
   * Delete Route
   */
  async deleteRoute({ dispatch }, routeId) {
    try {
      await this.$axios.$delete(`/routes/${routeId}`)
      //Refresh routes
      dispatch('getRoutes')
    } catch (error) {
      console.log(error)
    }
  },
  /*
   * Get Job History of a route
   */
  async getRouteJobHistory({ commit }, routeId) {
    try {
      commit('SET_ROUTE_JOB_HISTORY', [])
      let jobHistory = await this.$axios.$get(
        `/jobs?route=${routeId}&_sort=startTime:desc`
      )
      commit('SET_ROUTE_JOB_HISTORY', jobHistory)
    } catch (error) {
      console.log(error)
    }
  },
  /*
   * Get Recipients for a Route
   */
  async getRecipientsForRoute({ commit }, routeId) {
    try {
      let recipients = await this.$axios.$get(`/recipients?routeId=${routeId}`)
      commit('SET_RECIPIENTS', recipients)
      commit('SET_SELECTED_ROUTE_ID', routeId)
    } catch (error) {
      console.log(error)
    }
  },
  /*
   * Add new Recipient
   */
  async addRecipient({ dispatch }, dataObj) {
    try {
      await this.$axios.$post(`/recipients`, dataObj)
      //Refresh routes
      dispatch('getRecipientsForRoute', dataObj.route)
    } catch (error) {
      console.log(error)
    }
  },
  /*
   * Edit Recipient
   */
  async editRecipient({ dispatch }, dataObj) {
    try {
      await this.$axios.$put(`/recipients/${dataObj.id}`, dataObj)
      //Refresh routes
      dispatch('getRecipientsForRoute', this.state.login.selectedRouteId)
    } catch (error) {
      console.log(error)
    }
  },
  /*
   * Delete Recipient
   */
  async deleteRecipient({ dispatch }, recipientId) {
    try {
      await this.$axios.$delete(`/recipients/${recipientId}`)
      //Refresh routes
      dispatch('getRecipientsForRoute', this.state.login.selectedRouteId)
    } catch (error) {
      console.log(error)
    }
  },
  /*
   * Save Recipients from uploaded csv
   */
  async saveRecipients({ dispatch }, dataObj) {
    try {
      await this.$axios.$post(`/recipients/upload`, dataObj)
      //Refresh recipients
      if (this.state.login.selectedRouteId != null) {
        dispatch('getRecipientsForRoute', this.state.login.selectedRouteId)
      }
    } catch (error) {
      console.log(error)
    }
  },
  /*
   * Clear Recipients
   */
  clearRecipients({ commit }) {
    try {
      commit('SET_RECIPIENTS', [])
      commit('SET_SELECTED_ROUTE_ID', null)
    } catch (error) {
      console.log(error)
    }
  },
  /*
   * Send SMS for selected route
   */
  async sendSMS({ dispatch }, routeId) {
    try {
      await this.$axios.$post(`/routes/sendSMS`, {
        routeId: routeId,
      })
      //Refresh RouteJobHistory
      dispatch('getRouteJobHistory', routeId)
    } catch (error) {
      console.log(error)
    }
  },
}
/**
 * VUEX actions
 */
export const getters = {
  getSettings: (state) => {
    return state.settings
  },
  getUser: (state) => {
    return state.user
  },
  isLoggedIn: (state) => {
    return state.isLoggedIn
  },
  getRoutes: (state) => {
    return state.routes
  },
  getRouteJobHistory: (state) => {
    return state.routeJobHistory
  },
  //get recipients of selected route
  getRecipients: (state) => {
    return state.recipients
  },
}
