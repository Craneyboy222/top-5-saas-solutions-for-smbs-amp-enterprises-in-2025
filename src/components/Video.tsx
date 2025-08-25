import React from 'react';
import PropTypes from 'prop-types';

type VideoProps = {
  src: string;
  controls?: boolean;
  className?: string;
};

const Video: React.FC<VideoProps> = ({ src, controls = true, className = '' }) => {
  return (
    <video className={`w-full ${className}`} controls={controls} aria-label="Video content">
      <source src={src} type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  );
};

Video.propTypes = {
  src: PropTypes.string.isRequired,
  controls: PropTypes.bool,
  className: PropTypes.string,
};

export default Video;