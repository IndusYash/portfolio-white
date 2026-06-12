/* eslint-disable */
import { useEffect, useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer } from '@react-three/drei';
import {
    CuboidCollider,
    Physics,
    RigidBody,
    useRopeJoint,
} from '@react-three/rapier';
import * as THREE from 'three';

// ─── Types ────────────────────────────────────────────────────────────────────

interface LanyardProps {
    position?: [number, number, number];
    gravity?: [number, number, number];
    fov?: number;
    transparent?: boolean;
    className?: string;
}

// ─── Draw the card onto a canvas (returns a CanvasTexture) ───────────────────

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
}

function drawFrontCard(ctx: CanvasRenderingContext2D, W: number, H: number, photo?: HTMLImageElement, hoverProgress: number = 0) {
    ctx.clearRect(0, 0, W, H);

    // ── Background ──────────────────────────────────────────────────────────
    ctx.fillStyle = '#08080a';
    roundRect(ctx, 0, 0, W, H, 64);
    ctx.fill();

    // ── Technical Grid Details ──
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.015)';
    ctx.lineWidth = 1.5;
    for (let x = 60; x < W; x += 60) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 60; y < H; y += 60) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    // ── Dynamic Elegant Border ───────────────────────────────────────────
    const borderGrad = ctx.createLinearGradient(0, 0, W, H);
    borderGrad.addColorStop(0, 'rgba(255, 255, 255, 0.15)');
    borderGrad.addColorStop(0.5, `rgba(139, 92, 246, ${0.15 + hoverProgress * 0.2})`);
    borderGrad.addColorStop(1, 'rgba(255, 255, 255, 0.15)');
    ctx.strokeStyle = borderGrad;
    ctx.lineWidth = 10;
    roundRect(ctx, 5, 5, W - 10, H - 10, 64);
    ctx.stroke();

    // ── Lanyard hole ────────────────────────────────────────────────────────
    const holeX = W / 2, holeY = 100, holeR = 32;
    ctx.fillStyle = '#050507';
    ctx.beginPath(); ctx.arc(holeX, holeY, holeR, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(holeX, holeY, holeR, 0, Math.PI * 2); ctx.stroke();

    // ── Header Badge Title ──────────────────────────────────────────────────
    const badgeW = 460, badgeH = 64, badgeX = W / 2 - badgeW / 2, badgeY = 160;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
    roundRect(ctx, badgeX, badgeY, badgeW, badgeH, 12); ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)'; ctx.lineWidth = 2;
    roundRect(ctx, badgeX, badgeY, badgeW, badgeH, 12); ctx.stroke();
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.font = 'bold 26px monospace';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('• MEMBER IDENTITY CARD •', W / 2, badgeY + badgeH / 2);

    // ── Photo Frame (Square with rounded corners) ───────────────────────────
    const photoSize = 360;
    const photoX = W / 2 - photoSize / 2;
    const photoY = 275;
    const photoR = 32;

    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.lineWidth = 8;
    roundRect(ctx, photoX - 10, photoY - 10, photoSize + 20, photoSize + 20, photoR + 8);
    ctx.stroke();
    ctx.restore();

    if (photo) {
        ctx.save();
        roundRect(ctx, photoX, photoY, photoSize, photoSize, photoR);
        ctx.clip();
        const aspect = photo.width / photo.height;
        let sw = photoSize, sh = photoSize;
        let sx = photoX, sy = photoY;
        if (aspect > 1) {
            sw = photoSize * aspect;
            sx = photoX - (sw - photoSize) / 2;
        } else {
            sh = photoSize / aspect;
            sy = photoY - (sh - photoSize) / 2;
        }
        ctx.filter = 'contrast(1.05) saturate(0.9)';
        ctx.drawImage(photo, sx, sy, sw, sh);
        ctx.filter = 'none';
        ctx.restore();
    } else {
        ctx.fillStyle = '#18181b';
        ctx.save();
        roundRect(ctx, photoX, photoY, photoSize, photoSize, photoR);
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.font = 'bold 80px system-ui, sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('YO', W / 2, photoY + photoSize / 2);
    }

    // ── Name Text (Typographic, Elegant, High-Contrast) ──────────────────────
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 72px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
    ctx.fillText('YASHVARDHAN OJHA', W / 2, 735);
    
    // ── Subtitle (Role) ──
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.font = 'bold 36px monospace';
    ctx.fillText('AI SYSTEMS ENGINEER', W / 2, 795);

    // ── Divider ──
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(W / 2 - 240, 845); ctx.lineTo(W / 2 + 240, 845); ctx.stroke();

    // ── Info Grid (Higher contrast, larger font size) ────────────────────────
    const infoData = [
        { label: 'AFFILIATION', value: 'ATG World Networks' },
        { label: 'CREDENTIAL', value: 'B.Tech CSE (Class of 2027)' },
        { label: 'STATUS', value: 'ACTIVE AI RESEARCH' },
    ];
    const rowH = 92, rowStartY = 870, rowPad = 16;
    infoData.forEach((item, i) => {
        const ry = rowStartY + i * (rowH + rowPad);
        const rx = 70, rw = W - 140;
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
        roundRect(ctx, rx, ry, rw, rowH, 14); ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)'; ctx.lineWidth = 2;
        roundRect(ctx, rx, ry, rw, rowH, 14); ctx.stroke();
        
        // Label on left (higher contrast and size)
        ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
        ctx.font = 'bold 28px monospace';
        ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
        ctx.fillText(item.label, rx + 28, ry + rowH / 2);
        
        // Value on right (solid white for maximum contrast and size)
        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 32px monospace';
        ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        ctx.fillText(item.value, rx + rw - 28, ry + rowH / 2);
    });

    // ── Bottom Technical Bar ──
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    roundRect(ctx, 0, H - 12, W, 12, 0); ctx.fill();
}

function drawBackCard(ctx: CanvasRenderingContext2D, W: number, H: number, hoverProgress: number = 0) {
    ctx.clearRect(0, 0, W, H);

    // ── Background ──────────────────────────────────────────────────────────
    ctx.fillStyle = '#08080a';
    roundRect(ctx, 0, 0, W, H, 64);
    ctx.fill();

    // ── Technical Grid Details ──
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.015)';
    ctx.lineWidth = 1.5;
    for (let x = 60; x < W; x += 60) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 60; y < H; y += 60) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    // ── Dynamic Elegant Border ───────────────────────────────────────────
    const borderGrad = ctx.createLinearGradient(0, 0, W, H);
    borderGrad.addColorStop(0, 'rgba(255, 255, 255, 0.15)');
    borderGrad.addColorStop(0.5, `rgba(139, 92, 246, ${0.15 + hoverProgress * 0.2})`);
    borderGrad.addColorStop(1, 'rgba(255, 255, 255, 0.15)');
    ctx.strokeStyle = borderGrad;
    ctx.lineWidth = 10;
    roundRect(ctx, 5, 5, W - 10, H - 10, 64);
    ctx.stroke();

    // ── Lanyard hole ──
    const holeX = W / 2, holeY = 100, holeR = 32;
    ctx.fillStyle = '#050507';
    ctx.beginPath(); ctx.arc(holeX, holeY, holeR, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(holeX, holeY, holeR, 0, Math.PI * 2); ctx.stroke();

    // ── Barcode Detail in Center ──
    const barY = H * 0.38;
    const barH = 180;
    const barW = 500;
    const barX = W / 2 - barW / 2;
    
    // Draw background for barcode
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    roundRect(ctx, barX, barY, barW, barH, 8); ctx.fill();
    
    // Draw black lines of barcode (with stable deterministic generation)
    ctx.fillStyle = '#050507';
    let currX = barX + 30;
    const endX = barX + barW - 30;
    let seed = 42;
    function pseudoRandom() {
        const x = Math.sin(seed++) * 10000;
        return x - Math.floor(x);
    }
    while (currX < endX) {
        const w = Math.floor(pseudoRandom() * 8) + 2;
        if (currX + w < endX) {
            ctx.fillRect(currX, barY + 15, w, barH - 30);
        }
        currX += w + Math.floor(pseudoRandom() * 8) + 2;
    }
    
    // Barcode label (larger & higher contrast)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    ctx.font = 'bold 22px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('SECURE IDENTIFICATION BARCODE', W / 2, barY + barH + 45);
    ctx.fillText('YO-2027-NODE-RAPID-ACCESS', W / 2, barY + barH + 80);

    // ── Large watermark ──
    ctx.fillStyle = 'rgba(255, 255, 255, 0.02)';
    ctx.font = 'bold 120px system-ui, sans-serif';
    ctx.fillText('Y.O.', W / 2, H * 0.78);

    // ── Bottom Technical Bar ──
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    roundRect(ctx, 0, H - 12, W, 12, 0); ctx.fill();
}

function makeCardTexture(photo?: HTMLImageElement, hoverProgress: number = 0): THREE.CanvasTexture {
    const W = 1024, H = 1440;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d')!;
    drawFrontCard(ctx, W, H, photo, hoverProgress);
    const tex = new THREE.CanvasTexture(canvas);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    tex.anisotropy = 16;
    tex.needsUpdate = true;
    return tex;
}

function makeBackTexture(hoverProgress: number = 0): THREE.CanvasTexture {
    const W = 1024, H = 1440;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d')!;
    drawBackCard(ctx, W, H, hoverProgress);
    const tex = new THREE.CanvasTexture(canvas);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    tex.anisotropy = 16;
    // Mirror horizontally so it renders text in the correct direction on the back of the box
    tex.wrapS = THREE.RepeatWrapping;
    tex.repeat.x = -1;
    tex.offset.x = 1;
    tex.needsUpdate = true;
    return tex;
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Lanyard({
    position = [0, 0, 30],
    gravity = [0, -40, 0],
    fov = 20,
    transparent = true,
    className = '',
}: LanyardProps) {
    const [isMobile, setIsMobile] = useState<boolean>(
        () => typeof window !== 'undefined' && window.innerWidth < 768
    );

    useEffect(() => {
        const onResize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    const adjustedPosition = isMobile
        ? [position[0], position[1], position[2] * 1.35] as [number, number, number]
        : position;

    return (
        <div className={`relative z-0 w-full h-full flex justify-center items-center ${className}`}>
            <Canvas
                camera={{ position: adjustedPosition, fov }}
                dpr={[1, isMobile ? 1.5 : 2.5]}
                gl={{ alpha: transparent, antialias: true }}
                onCreated={({ gl }) =>
                    gl.setClearColor(new THREE.Color(0x000000), transparent ? 0 : 1)
                }
            >
                <ambientLight intensity={0.5} />
                <directionalLight position={[5, 5, 10]} intensity={1.2} />
                <Physics gravity={gravity} timeStep={isMobile ? 1 / 30 : 1 / 60}>
                    <Band isMobile={isMobile} />
                </Physics>
                <Environment blur={0}>
                    <Lightformer intensity={0.3} color="white" position={[0, -1, 5]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
                    <Lightformer intensity={0.4} color="white" position={[-1, -1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
                    <Lightformer intensity={0.4} color="white" position={[1, 1, 1]} rotation={[0, 0, Math.PI / 3]} scale={[100, 0.1, 1]} />
                    <Lightformer intensity={0.5} color="white" position={[-10, 0, 14]} rotation={[0, Math.PI / 2, Math.PI / 3]} scale={[100, 10, 1]} />
                </Environment>
            </Canvas>
        </div>
    );
}

// ─── Band ─────────────────────────────────────────────────────────────────────

interface BandProps { maxSpeed?: number; minSpeed?: number; isMobile?: boolean; }

function Band({ isMobile = false }: BandProps) {
    const bandMesh = useRef<THREE.Mesh>(null);
    const fixed = useRef<any>(null);
    const card = useRef<any>(null);

    const vec = useMemo(() => new THREE.Vector3(), []);
    const dir = useMemo(() => new THREE.Vector3(), []);

    const segmentProps: any = {
        canSleep: true,
        colliders: false,
        angularDamping: 4,
        linearDamping: 4,
    };

    // ── Card materials ───────────────────────────────────────────────────────
    const [frontMat, backMat, sideMat] = useMemo(() => {
        const fmTex = makeCardTexture();
        const fm = new THREE.MeshStandardMaterial({
            map: fmTex,
            roughness: 0.35,
            metalness: 0.05,
            envMapIntensity: 0.7,
            emissive: new THREE.Color(0xffffff),
            emissiveMap: fmTex,
            emissiveIntensity: 0.15,
        });
        const bmTex = makeBackTexture();
        const bm = new THREE.MeshStandardMaterial({
            map: bmTex,
            roughness: 0.35,
            metalness: 0.05,
            envMapIntensity: 0.7,
            emissive: new THREE.Color(0xffffff),
            emissiveMap: bmTex,
            emissiveIntensity: 0.15,
        });
        const sm = new THREE.MeshStandardMaterial({
            color: '#121214',
            roughness: 0.6,
            metalness: 0.1,
        });
        return [fm, bm, sm];
    }, []);

    // ── Static geometry & materials ──────────────────────────────────────────
    const { cardGeo, clipGeo, clampGeo, metalMat, bandMat } = useMemo(() => ({
        cardGeo: new THREE.BoxGeometry(0.8, 1.125, 0.01),
        clipGeo: new THREE.BoxGeometry(0.15, 0.3, 0.05),
        clampGeo: new THREE.BoxGeometry(0.15, 0.3, 0.05),
        metalMat: new THREE.MeshStandardMaterial({ color: '#e4e4e7', roughness: 0.2, metalness: 0.95 }),
        bandMat: new THREE.MeshStandardMaterial({ color: '#18181b', roughness: 0.6, metalness: 0.1, side: THREE.DoubleSide }),
    }), []);

    // ── Rope curve ───────────────────────────────────────────────────────────
    const curve = useMemo(() => new THREE.CatmullRomCurve3([
        new THREE.Vector3(), new THREE.Vector3(),
        new THREE.Vector3(), new THREE.Vector3(),
    ]), []);

    const [dragged, drag] = useState<false | THREE.Vector3>(false);
    const [hovered, hover] = useState(false);
    const [hoverProgress, setHoverProgress] = useState(0);
    const [loadedPhoto, setLoadedPhoto] = useState<HTMLImageElement | null>(null);

    // Use rope joint with longer distance for visible rope
    useRopeJoint(fixed, card, [[0, -0.12, 0], [0, 0.5625, 0], 0.8]);

    useEffect(() => {
        if (hovered) {
            document.body.style.cursor = dragged ? 'grabbing' : 'grab';
            return () => { document.body.style.cursor = 'auto'; };
        }
    }, [hovered, dragged]);

    // Load photo async
    useEffect(() => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.src = '/yash.jpg';
        img.onload = () => {
            setLoadedPhoto(img);
            if (frontMat.map) frontMat.map.dispose();
            const tex = makeCardTexture(img, 0);
            frontMat.map = tex;
            frontMat.emissiveMap = tex;
            frontMat.map.needsUpdate = true;
            frontMat.needsUpdate = true;
        };
    }, [frontMat]);

    // Animate hover progress
    useFrame((state, delta) => {
        // Smooth hover animation
        const targetProgress = hovered ? 1 : 0;
        const newProgress = THREE.MathUtils.lerp(hoverProgress, targetProgress, delta * 3);

        if (Math.abs(newProgress - hoverProgress) > 0.01) {
            setHoverProgress(newProgress);

            // Update front texture
            const oldFront = frontMat.map;
            const newFrontTex = makeCardTexture(loadedPhoto || undefined, newProgress);
            frontMat.map = newFrontTex;
            frontMat.emissiveMap = newFrontTex;
            frontMat.map.needsUpdate = true;
            frontMat.needsUpdate = true;
            if (oldFront) oldFront.dispose();

            // Update back texture
            const oldBack = backMat.map;
            const newBackTex = makeBackTexture(newProgress);
            backMat.map = newBackTex;
            backMat.emissiveMap = newBackTex;
            backMat.map.needsUpdate = true;
            backMat.needsUpdate = true;
            if (oldBack) oldBack.dispose();
        }
        if (dragged && typeof dragged !== 'boolean') {
            vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
            dir.copy(vec).sub(state.camera.position).normalize();
            vec.add(dir.multiplyScalar(state.camera.position.length()));
            card.current?.wakeUp();
            card.current?.setNextKinematicTranslation({
                x: vec.x - (dragged as THREE.Vector3).x,
                y: vec.y - (dragged as THREE.Vector3).y,
                z: vec.z - (dragged as THREE.Vector3).z,
            });
        }

        if (!fixed.current || !card.current) return;

        // Fake rope: simple curve from fixed to card (no physics for rope)
        const fixedPos = fixed.current.translation();
        const cardPos = card.current.translation();
        const cardTop = new THREE.Vector3(cardPos.x, cardPos.y + 0.5625, cardPos.z);

        // Create smooth curve
        const midPoint1 = new THREE.Vector3().lerpVectors(fixedPos, cardTop, 0.33);
        const midPoint2 = new THREE.Vector3().lerpVectors(fixedPos, cardTop, 0.66);

        curve.points[0].copy(cardTop);
        curve.points[1].copy(midPoint2);
        curve.points[2].copy(midPoint1);
        curve.points[3].copy(fixedPos);

        if (bandMesh.current) {
            const newGeo = new THREE.TubeGeometry(curve, isMobile ? 16 : 32, 0.06, 8, false);
            if (bandMesh.current.geometry) bandMesh.current.geometry.dispose();
            bandMesh.current.geometry = newGeo;
        }
    });

    return (
        <>
            <group position={[0, 1.5, 0]}>
                <RigidBody ref={fixed} {...segmentProps} type="fixed" />

                {/* ── ID Card ── */}
                <RigidBody
                    ref={card}
                    position={[0, -4.5, 0]}
                    mass={1}
                    linearDamping={0.8}
                    angularDamping={1.5}
                    colliders={false}
                    type={dragged ? 'kinematicPosition' : 'dynamic'}
                >
                    <CuboidCollider args={[0.8, 1.125, 0.01]} />
                    <group
                        scale={1.6}
                        position={[0, -0.5625, -0.05]}
                        onPointerOver={() => hover(true)}
                        onPointerOut={() => hover(false)}
                        onPointerUp={(e: any) => {
                            e.target.releasePointerCapture(e.pointerId);
                            drag(false);
                        }}
                        onPointerDown={(e: any) => {
                            e.target.setPointerCapture(e.pointerId);
                            drag(
                                new THREE.Vector3()
                                    .copy(e.point)
                                    .sub(vec.copy(card.current.translation()))
                            );
                        }}
                    >
                        <mesh geometry={cardGeo} material={[sideMat, sideMat, sideMat, sideMat, frontMat, backMat]} castShadow />
                        <mesh geometry={clipGeo} material={metalMat} position={[0, 0.65, 0.03]} />
                        <mesh geometry={clampGeo} material={metalMat} position={[0, 0.65, -0.03]} />
                    </group>
                </RigidBody>
            </group>

            {/* ── Rope ── */}
            <mesh ref={bandMesh} material={bandMat} />
        </>
    );
}
