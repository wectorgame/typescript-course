import type { ChangeEvent, FC, MouseEvent } from 'react'

type AdultOrNotProps = {
  setIsAdult: (isAdult: boolean) => void
}

export const AdultQuestion: FC<AdultOrNotProps> = ({ setIsAdult }) => {
  const yesHandler = (e: MouseEvent<HTMLButtonElement>) => {
    setIsAdult(true)
    console.log(e.screenX)
  }

  const noHandler = (e: MouseEvent<HTMLButtonElement>) => {
    setIsAdult(false)
    console.log(e.screenX)
  }
  const onChangeHandler = (event: ChangeEvent<HTMLInputElement>) => {
    console.log(event.target.value)
  }

  return (
    <div>
      <h1>есть 18 ?</h1>
      <button onClick={yesHandler}>Yes</button>
      <button onClick={noHandler}>No</button>
      <input type="text" onChange={onChangeHandler} />
    </div>
  )
}
