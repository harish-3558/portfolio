"use client";

import { useEffect, useState } from "react";
import Lottie from "lottie-react";

const AnimationLottie = ({ animationPath, width }) => {
  const [animationData, setAnimationData] = useState(
    typeof animationPath === "string" ? null : animationPath
  );

  useEffect(() => {
    if (typeof animationPath !== "string") {
      setAnimationData(animationPath);
      return;
    }

    let isMounted = true;

    fetch(animationPath)
      .then((response) => response.json())
      .then((data) => {
        if (isMounted) {
          setAnimationData(data);
        }
      })
      .catch(() => {
        if (isMounted) {
          setAnimationData(null);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [animationPath]);

  if (!animationData) {
    return <div style={{ width: width || "95%" }} />;
  }

  const defaultOptions = {
    loop: true,
    autoplay: true,
    animationData,
    style: {
      width: width || '95%',
    }
  };

  return (
    <Lottie {...defaultOptions} />
  );
};

export default AnimationLottie;
