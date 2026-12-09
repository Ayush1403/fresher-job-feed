const FOLD_PATH =
  "M18 111V73c0-14 7-27 19-34l44-27v19c0 12-6 22-16 28L43 72v24zM55 111V89c0-11 6-21 16-27l39-24v20c0 11-6 21-16 27z";

export default function FoldMark({ className, fill }) {
  return (
    <svg className={className} viewBox="0 0 128 128" aria-hidden="true">
      <path d={FOLD_PATH} fill={fill} />
    </svg>
  );
}
