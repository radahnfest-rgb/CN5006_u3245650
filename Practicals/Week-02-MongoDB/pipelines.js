const statistics = {
  averageAge: { $avg: '$age' },
  minimumAge: { $min: '$age' },
  maximumAge: { $max: '$age' },
  averageSalary: { $avg: '$salary' },
  minimumSalary: { $min: '$salary' },
  maximumSalary: { $max: '$salary' }
};

function salaryByAge(gender) {
  const { averageSalary, minimumSalary, maximumSalary } = statistics;
  return [
    { $match: { gender } },
    { $group: { _id: '$age', averageSalary, minimumSalary, maximumSalary } },
    { $sort: { _id: 1 } }
  ];
}

module.exports = {
  bachelorAgeAndSalaryByGender: [
    { $match: { education: 'Bachelor', age: { $gte: 21 } } },
    { $group: { _id: '$gender', ...statistics } },
    { $sort: { _id: 1 } }
  ],
  masterAgeAndSalaryByMaritalStatus: [
    { $match: { education: 'Master' } },
    { $group: { _id: '$maritalstatus', ...statistics } },
    { $sort: { _id: 1 } }
  ],
  femaleSalaryByAge: salaryByAge('Female'),
  maleSalaryByAge: salaryByAge('Male'),
  marriedAndUnmarriedByGender: [
    { $group: {
      _id: '$gender',
      married: { $sum: { $cond: [{ $eq: ['$maritalstatus', 'Married'] }, 1, 0] } },
      unmarried: { $sum: { $cond: [{ $eq: ['$maritalstatus', 'Married'] }, 0, 1] } }
    } },
    { $sort: { _id: 1 } }
  ]
};
