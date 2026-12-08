// Set & hero props for "Kunci Laci Jam 04:00"
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const DrawerDeskProp: React.FC<{f: number; shotName: string}> = ({f, shotName}) => {
  const isVibrate = shotName === 'rule_vibrate' || shotName === 'tick_tense';
  const isOpen = shotName === 'four_am_note' || shotName === 'payoff_mug';
  const vibX = isVibrate ? Math.sin(f * 2.4) * 0.025 : 0;
  const pullZ = isOpen ? 0.34 : shotName === 'pry_sand' ? 0.08 + Math.abs(Math.sin(f * 0.35)) * 0.05 : 0;

  return (
    <group position={[-0.7, 0, 6.55]} name="drawer_desk_0400">
      <mesh position={[0, 0.72, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.35, 0.06, 0.72]} />
        <meshStandardMaterial color="#7a3b22" roughness={0.65} />
      </mesh>
      {[[-0.6, 0.36, -0.28], [0.6, 0.36, -0.28], [-0.6, 0.36, 0.28], [0.6, 0.36, 0.28]].map(([lx, ly, lz], idx) => (
        <mesh key={idx} position={[lx, ly, lz]} castShadow receiveShadow>
          <boxGeometry args={[0.07, 0.72, 0.07]} />
          <meshStandardMaterial color="#4a2418" roughness={0.7} />
        </mesh>
      ))}
      <mesh position={[0.32, 0.36, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.52, 0.64, 0.62]} />
        <meshStandardMaterial color="#6b5240" roughness={0.65} />
      </mesh>
      <mesh position={[0.32 + vibX, 0.22, pullZ]} castShadow receiveShadow>
        <boxGeometry args={[0.48, 0.18, 0.64]} />
        <meshStandardMaterial color="#8a5a32" roughness={0.55} />
      </mesh>
      <mesh position={[0.32 + vibX, 0.22, 0.34 + pullZ]} castShadow>
        <boxGeometry args={[0.14, 0.03, 0.04]} />
        <meshStandardMaterial color="#f2b234" metalness={0.4} roughness={0.35} />
      </mesh>
      <mesh position={[-0.25, 0.81, 0.05]} castShadow receiveShadow>
        <cylinderGeometry args={[0.065, 0.06, 0.12, 20]} />
        <meshStandardMaterial color="#fdf9f6" roughness={0.35} />
      </mesh>
      {shotName === 'pry_sand' && (
        <mesh position={[0.32, 0.05, 0.45]} castShadow receiveShadow>
          <coneGeometry args={[0.24, 0.1, 18]} />
          <meshStandardMaterial color="#f2e3c0" roughness={0.9} />
        </mesh>
      )}
      {isOpen && (
        <mesh position={[0.32 + vibX, 0.33, 0.35 + pullZ]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
          <planeGeometry args={[0.24, 0.18]} />
          <meshStandardMaterial color="#fbf3e0" side={THREE.DoubleSide} roughness={0.6} />
        </mesh>
      )}
    </group>
  );
};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => {
  const sh = shotAt(f);
  return (
    <>
      <Set m={d} f={f} />
      <Town tod={tod} />
      <StreetClock hours={st.clock} />
      {st.cars.map((c, i) => <Car key={i} c={c} />)}
      <DrawerDeskProp f={f} shotName={sh.name} />
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;
