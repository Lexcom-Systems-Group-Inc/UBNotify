export default function ({ $axios, store, redirect }) {
  $axios.onRequest((config) => {
    if (store.state.login.token) {
      config.headers.common[
        'Authorization'
      ] = `Bearer ${store.state.login.token}`

      config.headers['Accept'] = 'application/json'
    }
  })

  $axios.onError((error) => {
    if (error.response && error.response.status === 500) {
      redirect('')
    }
  })
}
