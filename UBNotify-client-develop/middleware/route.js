export default function ({ route, from, store, redirect }) {
  if (!localStorage.getItem('token')) {
    return redirect('')
  }
}
