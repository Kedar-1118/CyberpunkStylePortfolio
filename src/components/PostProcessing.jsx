import { useMemo, memo } from 'react';
import { EffectComposer, Bloom, ChromaticAberration, Vignette } from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { Vector2 } from 'three';

// Memoize PostProcessing to prevent unnecessary re-renders
export const PostProcessing = memo(function PostProcessing() {
    // Memoize Vector2 to avoid recreation every render
    const chromaticOffset = useMemo(() => new Vector2(0.001, 0.001), []);

    return (
        <EffectComposer>
            <Bloom
                intensity={1.2}
                luminanceThreshold={0.2}
                luminanceSmoothing={0.9}
                mipmapBlur
            />
            <ChromaticAberration
                offset={chromaticOffset}
                blendFunction={BlendFunction.NORMAL}
            />
            <Vignette
                offset={0.3}
                darkness={0.7}
                blendFunction={BlendFunction.NORMAL}
            />
        </EffectComposer>
    );
});

export default PostProcessing;
