type PageHeadArtProps = { name: "hull" | "bridge" | "raft" | "boats" };

export default function PageHeadArt({ name }: PageHeadArtProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/assets/img/engraving/${name}.avif`}
      alt=""
      className="page-head-art"
    />
  );
}
