function Image({ src, alt = "", loading = "lazy", decoding = "async", ...props }) {
  const resolvedSrc = typeof src === "string" ? src : src?.src;

  return <img src={resolvedSrc} alt={alt} loading={loading} decoding={decoding} {...props} />;
}

export default Image;
