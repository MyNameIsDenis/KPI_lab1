function* ascendingNumbers(startWith) {
    if (typeof(startWith)!="number") throw new Error("Must pass number");
    let num = startWith;
    while (true){
        yield num++;
    }
}

function timeoutIterator(iterator, timeout){
    const beginTime = Date.now();
    timeout*=1000
    while (Date.now() - beginTime <= timeout ){
        let iteratorAnswer = iterator.next();
        if (!iteratorAnswer.done)  console.log(iteratorAnswer.value)
    }

}

timeoutIterator(ascendingNumbers(0), 50)