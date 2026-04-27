import { adsApi } from '../api'

export default {
  state: {
    ads: []
  },
  mutations: {
    setAds(state, ads) {
      state.ads = ads
    },
    createAd(state, payload) {
      state.ads.push(payload)
    },
    updateAd(state, { title, desc, id }) {
      const ad = state.ads.find(a => a.id === id)
      if (ad) {
        ad.title = title
        ad.desc = desc
      }
    }
  },
  actions: {
    async loadAds({ commit }) {
      commit('clearError', null, { root: true })
      commit('setLoading', true, { root: true })
      try {
        const ads = await adsApi.getAll()
        commit('setAds', ads)
        commit('setLoading', false, { root: true })
      } catch (error) {
        commit('setLoading', false, { root: true })
        commit('setError', error.message, { root: true })
        throw error
      }
    },
    async createAd({ commit, dispatch, getters }, payload) {
      commit('clearError', null, { root: true })
      commit('setLoading', true, { root: true })
      try {
        const ad = await adsApi.create({
          title: payload.title,
          description: payload.desc,
          promo: payload.promo,
          image_url: payload.src,
          user_id: getters.user != null ? getters.user.id : '1'
        })
        await dispatch('loadAds')
        commit('setLoading', false, { root: true })
        return Promise.resolve()
      } catch (error) {
        commit('setLoading', false, { root: true })
        commit('setError', error.message, { root: true })
        throw error
      }
    },
    async updateAd({ commit }, { title, desc, id }) {
      commit('clearError', null, { root: true })
      commit('setLoading', true, { root: true })
      try {
        const ad = await adsApi.update(id, {
          title,
          description: desc
        })
        commit('updateAd', { title, desc, id })
        commit('setLoading', false, { root: true })
        return Promise.resolve()
      } catch (error) {
        commit('setLoading', false, { root: true })
        commit('setError', error.message, { root: true })
        throw error
      }
    }
  },
  getters: {
    ads(state) {
      return state.ads
    },
    promoAds(state) {
      return state.ads.filter(ad => ad.promo)
    },
    myAds(state, getters) {
      if (!getters.user) return []
      return state.ads.filter(ad => ad.user_id === getters.user.id)
    },
    adById(state) {
      return id => {
        return state.ads.find(ad => ad.id === id)
      }
    }
  }
}