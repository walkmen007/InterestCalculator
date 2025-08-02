function InterestCalculator(trnxDetail){
    let principal = Number(trnxDetail.principal);
    let interest = Number(trnxDetail.rateOfInterest);
    const paymentList = trnxDetail.paymentList;
    let interestAmt = 0;
    let startDate = trnxDetail.date;
    paymentList.forEach((item, index)=>{
        let endDate = item.date
        const dayDiff = calculateDayDiff(startDate, endDate);
        const perDayInterest = calculateInterest(principal, interest)
        interestAmt = interestAmt + (dayDiff*perDayInterest);
        principal = principal - item.amount;
        startDate = endDate;
    });
    console.log("Final Total Interest Amount ", interestAmt)
}

function calculateInterest(principal, interest){
    let yearlyInterestAmt = Math.floor((principal*interest)/100);
    let perDayInterest = Math.floor(yearlyInterestAmt/365);
    return perDayInterest;
}

function calculateDayDiff(startDate, endDate){
    startDate = new Date(startDate);
    endDate = new Date(endDate)
    let diff = endDate-startDate;
    diff = diff / (1000*3600*24);
    return diff;
}

let trnxDetail = {
    principal: 400000,
    date: '2024-10-23',
    rateOfInterest: 7,
    paymentList:[
        {
            amount: 50000,
            date: '2024-11-30',
        },
        {
            amount: 26704,
            date: '2025-01-13',
        },
        {
            amount: 25000,
            date: '2025-03-01',
        },
        {
            amount: 25000,
            date: '2025-05-01',
        },
        {
            amount: 40000,
            date: '2025-05-10',
        },
        {
            amount: 50000,
            date: '2025-05-10',
        },
        {
            amount: 18345,
            date: '2025-05-25',
        },
        {
            amount: 25000,
            date: '2025-05-31',
        },
        {
            amount: 25000,
            date: '2025-07-01',
        },
        {
            amount: 50000,
            date: '2025-07-31',
        },
        {
            amount:65047 ,
            date: '2025-08-01',
        },

    ]
}

InterestCalculator(trnxDetail)



