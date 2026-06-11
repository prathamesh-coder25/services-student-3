import { Injectable } from '@angular/core';
import { IRes, Istudent } from '../model/student';
import { Observable, of, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
stdArr : Array<Istudent> =[
   {
    fname: 'Michael',
    lname: 'Jordan',
    email: 'michael.jordan@gmail.com',
    contact: 9123456780,
    stdId: '301',
    isActive: true
  },
  {
    fname: 'Emma',
    lname: 'Watson',
    email: 'emma.watson@gmail.com',
    contact: 9234567810,
    stdId: '302',
    isActive: false
  },
  {
    fname: 'David',
    lname: 'Miller',
    email: 'david.miller@gmail.com',
    contact: 9345678120,
    stdId: '303',
    isActive: true
  },
  {
    fname: 'Sophia',
    lname: 'Brown',
    email: 'sophia.brown@gmail.com',
    contact: 9456781230,
    stdId: '304',
    isActive: false
  },
  {
    fname: 'James',
    lname: 'Wilson',
    email: 'james.wilson@gmail.com',
    contact: 9567812340,
    stdId: '305',
    isActive: true
  },
  {
    fname: 'Olivia',
    lname: 'Taylor',
    email: 'olivia.taylor@gmail.com',
    contact: 9678123450,
    stdId: '306',
    isActive: true
  },
  {
    fname: 'Daniel',
    lname: 'Anderson',
    email: 'daniel.anderson@gmail.com',
    contact: 9781234560,
    stdId: '307',
    isActive: false
  },
  {
    fname: 'Ava',
    lname: 'Thomas',
    email: 'ava.thomas@gmail.com',
    contact: 9892345670,
    stdId: '308',
    isActive: true
  },
  {
    fname: 'Ethan',
    lname: 'Jackson',
    email: 'ethan.jackson@gmail.com',
    contact: 9903456781,
    stdId: '309',
    isActive: false
  },
  {
    fname: 'Mia',
    lname: 'White',
    email: 'mia.white@gmail.com',
    contact: 9014567892,
    stdId: '310',
    isActive: true
  },
  {
    fname: 'Alexander',
    lname: 'Harris',
    email: 'alex.harris@gmail.com',
    contact: 9125678903,
    stdId: '311',
    isActive: true
  },
  {
    fname: 'Charlotte',
    lname: 'Martin',
    email: 'charlotte.martin@gmail.com',
    contact: 9236789014,
    stdId: '312',
    isActive: false
  },
  {
    fname: 'Benjamin',
    lname: 'Clark',
    email: 'benjamin.clark@gmail.com',
    contact: 9347890125,
    stdId: '313',
    isActive: true
  },
  {
    fname: 'Amelia',
    lname: 'Lewis',
    email: 'amelia.lewis@gmail.com',
    contact: 9458901236,
    stdId: '314',
    isActive: true
  },
  {
    fname: 'Lucas',
    lname: 'Walker',
    email: 'lucas.walker@gmail.com',
    contact: 9569012347,
    stdId: '315',
    isActive: false
  }
]

private editStdSub$ : Subject<Istudent> = new Subject()
editStdObs$ : Observable<Istudent> = this.editStdSub$.asObservable()
  constructor() { }


createStudent(student : Istudent) : Observable<IRes<Istudent>> {
  this.stdArr.push(student)
  return of({
    msg : `The Student with id ${student.stdId} added successfully !!!`,
    data : student

  })
}

  emitEditStd(std : Istudent){
    this.editStdSub$.next(std)
  }
  
  fetchStudents() : Observable<Istudent[]> {
    return of(this.stdArr)
  }
 
  updateStudent(updatedStd : Istudent){
    let GET_INDEX = this.stdArr.findIndex(s => s.stdId === updatedStd.stdId)
    this.stdArr[GET_INDEX] = updatedStd
    return of({
      msg : `The Student with id ${updatedStd.stdId} is updated successfully !!!`,
      data : updatedStd
    })

  }


  removeStd(id:string): Observable<IRes<Istudent>>{
    let GET_INDEX = this.stdArr.findIndex(s => s.stdId === id);
    let removeStd = this.stdArr.splice(GET_INDEX, 1)
    return of ({
      msg : `The student with id ${id} removed successfully !!!`,
      data: removeStd[0]
    })
  }

}

