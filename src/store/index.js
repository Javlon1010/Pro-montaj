import { createStore } from 'pinia'
import videoStore from './videoStore'

export default function useVideoStore() {
  return videoStore()
}
