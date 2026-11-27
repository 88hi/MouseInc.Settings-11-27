<template>
  <div class="gesture-select">
    <el-select
      :model-value="modelValue"
      :filterable="true"
      class="full-width"
      @change="onchange"
    >
      <el-option
        v-for="(gesture, index) in validGestures"
        :key="index"
        :value="index"
        :label="index"
      >
        <div class="option-container">
          <div class="gesture-preview" v-if="gesture">
            <img :src="gesture" class="gesture-img" />
          </div>
          <div class="gesture-label">
            <span class="gesture-name">{{ index }}</span>
            <span v-if="getWheelLabel(index)" class="gesture-hint">{{ getWheelLabel(index) }}</span>
          </div>
        </div>
      </el-option>
    </el-select>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useStore } from 'vuex'
import { useI18n } from 'vue-i18n'
import { wheelGestureIcons } from '@/libs/wheelGestures'

defineProps<{
  modelValue: string
}>()

const emit = defineEmits<{
  (_e: 'update:modelValue', _value: string): void
}>()

const store = useStore()
const { t } = useI18n()

const gestures = computed(() => store.getters.gestures)

const validGestures = computed(() => {
  const result: Record<string, string> = {}
  for (const k in gestures.value) {
    if (k !== 'placeholder') {
      result[k] = gestures.value[k]
    }
  }
  if (!result.WheelSwitchUp) {
    result.WheelSwitchUp = wheelGestureIcons.WheelSwitchUp
  }
  if (!result.WheelSwitchDown) {
    result.WheelSwitchDown = wheelGestureIcons.WheelSwitchDown
  }
  return result
})

const getWheelLabel = (sign: string): string => {
  if (sign === 'WheelSwitchUp') return t('wheel_switch_up')
  if (sign === 'WheelSwitchDown') return t('wheel_switch_down')
  return ''
}

const onchange = (val: string) => {
  emit('update:modelValue', val)
}
</script>

<style lang="less" scoped>
.gesture-select {
  width: 100%;
}

.option-container {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  height: 100%;
}

.gesture-preview {
  display: flex;
  align-items: center;

  .gesture-img {
    width: 28px;
    height: 28px;
    object-fit: contain;
  }
}

.gesture-label {
  display: flex;
  align-items: center;
  gap: 8px;
}

.gesture-name {
  color: var(--text-secondary);
  font-family: monospace;
  font-size: 13px;
}

.gesture-hint {
  color: var(--text-tertiary, var(--text-secondary));
  font-size: 12px;
  opacity: 0.85;
}

.full-width {
  width: 100%;
}
</style>
