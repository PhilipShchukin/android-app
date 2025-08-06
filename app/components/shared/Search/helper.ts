export function findBoxPage(
    boxNumber: number,
    allBoxNumbers: number[],
    itemsPerPage:number
): number{
    const boxIndex = allBoxNumbers.indexOf(boxNumber)

    if (boxIndex === -1) return 1

    return Math.floor(boxIndex / itemsPerPage) + 1
}