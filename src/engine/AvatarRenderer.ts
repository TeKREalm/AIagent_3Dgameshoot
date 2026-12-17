import * as THREE from 'three';
import { WEAPONS } from '../config/weapons';
import { PlayerState, Team } from '../types';

interface AvatarNode {
  group: THREE.Group;
  body: THREE.Mesh;
  head: THREE.Mesh;
  leftLeg: THREE.Mesh;
  rightLeg: THREE.Mesh;
  gun: THREE.Mesh;
  shield: THREE.Mesh;
  nameSprite: THREE.Sprite;
  walkPhase: number;
  team: Team;
}

function makeNameTagSprite(name: string, team: Team, isBot: boolean): THREE.Sprite {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 64;
  const ctx = canvas.getContext('2d')!;
  ctx.fillStyle = team === 'red' ? 'rgba(185, 28, 28, 0.78)' : 'rgba(29, 78, 216, 0.78)';
  ctx.roundRect(12, 12, 232, 40, 10);
  ctx.fill();
  ctx.font = 'bold 22px sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const label = isBot ? `[AI] ${name}` : name;
  ctx.fillText(label.slice(0, 14), 128, 33);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: true });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.set(1.35, 0.34, 1);
  return sprite;
}

export class AvatarRenderer {
  private avatars = new Map<string, AvatarNode>();
  private scene: THREE.Scene;

  constructor(scene: THREE.Scene) {
    this.scene = scene;
  }

  public clear() {
    for (const node of this.avatars.values()) {
      this.scene.remove(node.group);
    }
    this.avatars.clear();
  }

  public sync(players: Map<string, PlayerState>, localId: string, localTeam: Team, dt: number) {
    // Remove stale
    for (const [id, node] of this.avatars.entries()) {
      if (!players.has(id) || id === localId) {
        this.scene.remove(node.group);
        this.avatars.delete(id);
      }
    }

    for (const p of players.values()) {
      if (p.id === localId) continue;

      let node = this.avatars.get(p.id);
      if (!node || node.team !== p.team) {
        if (node) this.scene.remove(node.group);
        node = this.createAvatar(p);
        this.avatars.set(p.id, node);
        this.scene.add(node.group);
      }

      node.group.visible = p.alive;
      if (!p.alive) continue;

      node.group.position.set(p.x, p.y, p.z);
      node.group.rotation.y = p.yaw;

      // Crouch scaling
      const crouchOffset = p.crouch ? -0.35 : 0;
      node.body.position.y = 1.02 + crouchOffset;
      node.head.position.y = 1.56 + crouchOffset;
      node.gun.position.y = 1.12 + crouchOffset;
      node.shield.position.y = 0.98 + crouchOffset;
      node.nameSprite.position.y = 2.02 + crouchOffset;

      // Only show friendly nametag through distance cleanly; enemy nametag visible only when close
      node.nameSprite.visible = p.team === localTeam;

      // Shield visibility when holding riot shield in slot 3
      const holdingShield = p.activeSlot === 3 && p.meleeId === 'riot_shield' && p.shieldHp > 0;
      node.shield.visible = holdingShield;

      // Gun color matching active weapon
      const activeId =
        p.activeSlot === 1
          ? p.primaryId
          : p.activeSlot === 2
          ? p.secondaryId
          : p.activeSlot === 3
          ? p.meleeId
          : p.grenades[p.activeGrenadeIdx] ?? null;
      if (activeId && WEAPONS[activeId]) {
        (node.gun.material as THREE.MeshStandardMaterial).color.setHex(WEAPONS[activeId].color);
      }

      // Walk leg swing animation
      const speed = Math.hypot(p.vx, p.vz);
      if (speed > 0.3) {
        node.walkPhase += dt * speed * 2.1;
        const swing = Math.sin(node.walkPhase) * 0.5;
        node.leftLeg.rotation.x = swing;
        node.rightLeg.rotation.x = -swing;
      } else {
        node.leftLeg.rotation.x *= 0.85;
        node.rightLeg.rotation.x *= 0.85;
      }
    }
  }

  private createAvatar(p: PlayerState): AvatarNode {
    const group = new THREE.Group();
    const teamColor = p.team === 'red' ? 0xdc2626 : 0x2563eb;
    const accentColor = p.team === 'red' ? 0x7f1d1d : 0x1e3a8a;

    const armorMat = new THREE.MeshStandardMaterial({ color: teamColor, roughness: 0.55 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 });
    const headMat = new THREE.MeshStandardMaterial({ color: 0xf1c27d, roughness: 0.65 });
    const helmetMat = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.45 });

    // Legs
    const legGeo = new THREE.BoxGeometry(0.22, 0.72, 0.24);
    const leftLeg = new THREE.Mesh(legGeo, darkMat);
    leftLeg.position.set(-0.15, 0.36, 0);
    const rightLeg = new THREE.Mesh(legGeo, darkMat);
    rightLeg.position.set(0.15, 0.36, 0);

    // Torso
    const body = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.68, 0.32), armorMat);
    body.position.set(0, 1.02, 0);

    // Head + tactical visor/helmet
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), headMat);
    head.position.set(0, 1.56, 0);
    const helmet = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.18, 0.38), helmetMat);
    helmet.position.set(0, 0.11, 0);
    head.add(helmet);

    // Held weapon
    const gun = new THREE.Mesh(
      new THREE.BoxGeometry(0.1, 0.12, 0.65),
      new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.4, metalness: 0.5 })
    );
    gun.position.set(0.28, 1.12, -0.35);

    // Riot shield
    const shield = new THREE.Mesh(
      new THREE.BoxGeometry(0.75, 1.15, 0.08),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.4, metalness: 0.6 })
    );
    shield.position.set(0, 0.98, -0.44);
    shield.visible = false;

    const nameSprite = makeNameTagSprite(p.name, p.team, p.isBot);
    nameSprite.position.set(0, 2.02, 0);

    group.add(leftLeg, rightLeg, body, head, gun, shield, nameSprite);

    return {
      group,
      body,
      head,
      leftLeg,
      rightLeg,
      gun,
      shield,
      nameSprite,
      walkPhase: 0,
      team: p.team,
    };
  }
}
