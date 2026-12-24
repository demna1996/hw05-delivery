# hw05-delivery

## ტერმინალის შედეგი

```
Order total 20, distance 4 km, member: true - delivery is free.
Order total 60, distance 8 km, member: false - delivery is free.
Order total 15, distance 12 km, member: false - the delivery fee is 9.
```

## სატესტო შემთხვევები

| შემთხვევა           | orderTotal | distanceKm | isMember | შედეგი                                                                 |
| ------------------- | ---------- | ---------- | -------- | ---------------------------------------------------------------------- |
| წევრი               | 20         | 4          | true     | Order total 20, distance 4 km, member: true - delivery is free.        |
| დიდი შეკვეთა        | 60         | 8          | false    | Order total 60, distance 8 km, member: false - delivery is free.       |
| პატარა შეკვეთა შორს | 15         | 12         | false    | Order total 15, distance 12 km, member: false - the delivery fee is 9. |

## შეცდომა, რომელსაც წავაწყდი

(შეავსე: შეცდომის ტიპი და როგორ გაასწორე)
ReferenceError: isMembers is not defined. if-ში isMember-ის ნაცვლად isMembers ეწერა. სახელი isMember-ით გავასწორე და პროგრამა გაეშვა.
