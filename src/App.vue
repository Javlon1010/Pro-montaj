<template>
  <div id="app" style="padding: 2rem; text-align: center;">
    <h1> PRO Montaj</h1>
    <p>{{ message }}</p>
    <button @click="test">Test</button>
  </div>
</template>

<script>
import { ref } from "vue"

export default {
  setup() {
    const message = ref("Sayt ishlayapti!")
    return {
      message,
      test: () => { message.value = "Tugma ishladi!" }
    }
  }
}
</script>
