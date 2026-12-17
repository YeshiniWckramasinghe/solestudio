import { useEffect, useMemo } from 'react'
import * as THREE from 'three'
import { useGLTF } from '@react-three/drei'
import { partOf } from '../data/parts'
import { applyMaterial } from '../utils/materialTextures'

useGLTF.preload('/models/test/scene.gltf')

const MODEL_SIZE = 3
const NO_STRETCH = [1, 1, 1]

export default function Shoe({ modelPath, colors, material, stretch = NO_STRETCH }) {
  const { scene } = useGLTF(modelPath)

  const shoe = useMemo(() => {
    const copy = scene.clone(true)

    // right shoe eka ain karanna
    const toRemove = []
    copy.traverse((o) => {
      if (o.isMesh && o.name.toLowerCase().includes('right_')) toRemove.push(o)
    })
    toRemove.forEach((o) => o.parent.remove(o))

    // customizable parts walata aluth material ekak
    copy.traverse((o) => {
      if (!o.isMesh) return
      const part = partOf(o.material.name)
      o.userData.part = part
      if (!part) return
      const old = o.material
      o.material = new THREE.MeshPhysicalMaterial({
        normalMap: old.normalMap,
        side: old.side,
        roughness: 0.7,
        metalness: 0,
      })
    })

    // size eka normalize, stretch apply, center karanna
    const box = new THREE.Box3().setFromObject(copy)
    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    const base = MODEL_SIZE / Math.max(size.x, size.y, size.z)
    const s = new THREE.Vector3(...stretch).multiplyScalar(base)
    copy.scale.copy(s)
    copy.position.copy(center).multiply(s).negate()

    return copy
  }, [scene, stretch])

  useEffect(() => {
    shoe.traverse((o) => {
      if (o.isMesh && o.userData.part) {
        o.material.color.set(colors[o.userData.part])
      }
    })
  }, [shoe, colors])

  useEffect(() => {
    shoe.traverse((o) => {
      if (o.isMesh && o.userData.part === 'upper') {
        applyMaterial(o.material, material)
      }
    })
  }, [shoe, material])

  return <primitive object={shoe} />
}