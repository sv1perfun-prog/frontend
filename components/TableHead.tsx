type Props = { columns: string[]; className?: string };

export default function TableHead({ columns, className }: Props) {
  return (
    <thead className={className}>
      <tr>
        {columns.map((column) => (
          <th
            key={column}
            className="border-b border-gold pr-4 pb-3 text-left text-small font-medium text-muted last:pr-0"
          >
            {column}
          </th>
        ))}
      </tr>
    </thead>
  );
}
