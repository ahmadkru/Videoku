import React from 'react';
import {Composition, Still} from 'remotion';
import {DURASI, FPS, Video} from './animasi/Video';
import {Sampul} from './animasi/Sampul';
import {PROJECTS} from './projects';
import {ReelComposition} from './reel/ReelComposition';
import {totalFrames} from './reel/types';

export const RemotionRoot: React.FC = () => (
  <>
    {/* Reel motion graphic (kartu + caption), satu per proyek di src/projects */}
    {Object.entries(PROJECTS).map(([slug, data]) => {
      const fps = data.project_metadata.fps ?? 30;
      return (
        <Composition
          key={slug}
          id={`Reel-${slug}`}
          component={ReelComposition}
          defaultProps={{data}}
          durationInFrames={totalFrames(data, fps)}
          fps={fps}
          width={1080}
          height={1920}
        />
      );
    })}

    {/* Animasi tokoh balok dengan mulut ikut suara + subtitle kata demi kata */}
    <Composition id="Video" component={Video} durationInFrames={DURASI} fps={FPS} width={1080} height={1920} />
    <Still id="Sampul" component={Sampul} defaultProps={{judul: 'Bikin Animasi dari Balok'}} width={1080} height={1920} />
  </>
);
