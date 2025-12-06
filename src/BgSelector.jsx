export default function BgSelector({ options, selected, select }) {
  return (
    <nav className="pl-2 pt-2">
      <ul className="flex gap-2">
        {options.map((op, i) => (
          <li key={op.name + "-background"} className="bg-option hover:scale-110 border-2 w-6 h-6 text-[0rem]" style={{backgroundColor: op.color}}>
            <button title={"Set " + op.name + " background"} onClick={e => select(e.target.dataset.index)} className="w-full h-full" data-index={i}>Set {op.name} background</button>
          </li>
        ))}
      </ul>
    </nav>
  );
}
