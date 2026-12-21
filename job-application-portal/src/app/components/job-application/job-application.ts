
import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormArray,
  Validators,
  AbstractControl,
  ValidationErrors,
  ValidatorFn
} from '@angular/forms';

import { ApplicationService } from '../../services/application';
import { Application } from '../../models/application.model';

import { nameValidator } from '../../validators/name.validator';
import { emailDomainValidator } from '../../validators/email-domain.validator';
import { passwordStrengthValidator } from '../../validators/password-strength.validator';
import { passwordMatchValidator } from '../../validators/password-match.validator';
import { minimumAgeValidator } from '../../validators/age.validator';
import { usernameValidator } from '../../validators/username.validator';

@Component({
  selector: 'app-job-application',
  standalone: false,
  templateUrl: './job-application.html',
  styleUrl: './job-application.css'
})
export class JobApplicationComponent implements OnInit {

  applicationForm: FormGroup;
  submitted = false;
  successMessage = '';

  qualifications = [
    'B.Tech', 'B.E', 'B.Sc', 'BCA', 'MCA', 'M.Tech', 'MBA'
  ];

  jobRoles = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'Software Tester',
    'Data Analyst',
    'UI/UX Designer'
  ];

  proficiencyLevels = [
    'Beginner',
    'Intermediate',
    'Advanced'
  ];

  currentYear = new Date().getFullYear();

  constructor(
    private fb: FormBuilder,
    private applicationService: ApplicationService
  ) {

    this.applicationForm = this.fb.group({

      personalInformation: this.fb.group({

        fullName: ['', [
          Validators.required,
          Validators.minLength(3),
          nameValidator()
        ]],

        email: ['', [
          Validators.required,
          Validators.email,
          emailDomainValidator(['gmail.com', 'outlook.com', 'yahoo.com'])
        ]],

        phoneNumber: ['', [
          Validators.required,
          Validators.pattern(/^[0-9]{10}$/)
        ]],

        dateOfBirth: ['', [
          Validators.required,
          minimumAgeValidator(18)
        ]],

        gender: ['', Validators.required],

        address: ['', [
          Validators.required,
          Validators.minLength(10)
        ]],

        city: ['', Validators.required],

        pinCode: ['', [
          Validators.required,
          Validators.pattern(/^[0-9]{6}$/)
        ]]

      }),

      educationalInformation: this.fb.group({

        qualification: ['', Validators.required],

        specialization: ['', Validators.required],

        collegeName: ['', Validators.required],

        graduationYear: ['', [
          Validators.required,
          Validators.min(1950),
          Validators.max(this.currentYear)
        ]],

        percentage: ['', [
          Validators.required,
          Validators.min(0),
          Validators.max(100)
        ]]

      }),

      professionalInformation: this.fb.group({

        jobRole: ['', Validators.required],

        experienceType: ['Fresher', Validators.required],

        yearsOfExperience: [''],

        previousCompany: [''],

        expectedSalary: ['', [
          Validators.required,
          Validators.min(15000)
        ]],

        preferredLocation: ['', Validators.required],

        noticePeriod: ['']

      }),

      accountInformation: this.fb.group({

        username: ['', [
          Validators.required,
          Validators.minLength(5),
          usernameValidator()
        ]],

        password: ['', [
          Validators.required,
          Validators.minLength(6),
          passwordStrengthValidator()
        ]],

        confirmPassword: ['', Validators.required],

        termsAccepted: [false, Validators.requiredTrue]

      }, {
        validators: passwordMatchValidator()
      }),

      skills: this.fb.array([
        this.createSkill()
      ], {
        validators: this.duplicateSkillsValidator()
      }),

      projects: this.fb.array([])

    });

  }

  ngOnInit(): void {
    this.setupExperienceValidation();
  }

  get skills(): FormArray {
    return this.applicationForm.get('skills') as FormArray;
  }

  get projects(): FormArray {
    return this.applicationForm.get('projects') as FormArray;
  }

  get personalInformation(): FormGroup {
    return this.applicationForm.get('personalInformation') as FormGroup;
  }

  get educationalInformation(): FormGroup {
    return this.applicationForm.get('educationalInformation') as FormGroup;
  }

  get professionalInformation(): FormGroup {
    return this.applicationForm.get('professionalInformation') as FormGroup;
  }

  get accountInformation(): FormGroup {
    return this.applicationForm.get('accountInformation') as FormGroup;
  }

  createSkill(): FormGroup {
    return this.fb.group({
      skillName: ['', Validators.required],
      proficiency: ['', Validators.required]
    });
  }

  createProject(): FormGroup {
    return this.fb.group({
      projectTitle: ['', Validators.required],
      technologiesUsed: ['', Validators.required],
      projectDescription: ['', [
        Validators.required,
        Validators.minLength(20)
      ]],
      githubUrl: ['', Validators.pattern(
        /^https?:\/\/(www\.)?github\.com\/.+$/
      )]
    });
  }

  addSkill(): void {
    if (this.skills.length < 10) {
      this.skills.push(this.createSkill());
    }
  }

  removeSkill(index: number): void {
    if (this.skills.length > 1) {
      this.skills.removeAt(index);
    }
  }

  addProject(): void {
    this.projects.push(this.createProject());
  }

  removeProject(index: number): void {
    this.projects.removeAt(index);
  }

  duplicateSkillsValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {

      const skillArray = control as FormArray;

      const names = skillArray.controls
        .map(skill =>
          skill.get('skillName')?.value?.trim().toLowerCase()
        )
        .filter(name => !!name);

      const hasDuplicates = new Set(names).size !== names.length;

      return hasDuplicates ? { duplicateSkills: true } : null;
    };
  }

  setupExperienceValidation(): void {

    const experienceType = this.professionalInformation.get('experienceType');

    experienceType?.valueChanges.subscribe(value => {

      const years = this.professionalInformation.get('yearsOfExperience');
      const company = this.professionalInformation.get('previousCompany');
      const notice = this.professionalInformation.get('noticePeriod');

      if (value === 'Experienced') {

        years?.setValidators([
          Validators.required,
          Validators.min(1)
        ]);

        company?.setValidators([
          Validators.required
        ]);

        notice?.setValidators([
          Validators.required
        ]);

      } else {

        years?.clearValidators();
        company?.clearValidators();
        notice?.clearValidators();

        years?.reset('');
        company?.reset('');
        notice?.reset('');

      }

      years?.updateValueAndValidity();
      company?.updateValueAndValidity();
      notice?.updateValueAndValidity();

    });

  }

  isExperienced(): boolean {
    return this.professionalInformation.get('experienceType')?.value === 'Experienced';
  }

  loadSampleApplication(): void {

    this.skills.clear();
    this.skills.push(this.createSkill());
    this.projects.clear();

    this.applicationForm.setValue({

      personalInformation: {
        fullName: 'Rahul Kumar',
        email: 'rahul@gmail.com',
        phoneNumber: '9876543210',
        dateOfBirth: '2000-05-15',
        gender: 'Male',
        address: 'Hyderabad Telangana India',
        city: 'Hyderabad',
        pinCode: '500001'
      },

      educationalInformation: {
        qualification: 'B.Tech',
        specialization: 'Information Technology',
        collegeName: 'ABC Engineering College',
        graduationYear: this.currentYear,
        percentage: 85
      },

      professionalInformation: {
        jobRole: 'Frontend Developer',
        experienceType: 'Fresher',
        yearsOfExperience: '',
        previousCompany: '',
        expectedSalary: 25000,
        preferredLocation: 'Hyderabad',
        noticePeriod: ''
      },

      accountInformation: {
        username: 'rahul123',
        password: 'Job@123',
        confirmPassword: 'Job@123',
        termsAccepted: true
      },

      skills: [
        {
          skillName: 'Angular',
          proficiency: 'Intermediate'
        }
      ],

      projects: []

    });

  }

  updatePersonalInformation(): void {

    this.personalInformation.patchValue({
      fullName: 'Rahul Kumar Updated',
      city: 'Bangalore'
    });

  }

  resetApplication(): void {

    this.applicationForm.reset();

    this.skills.clear();
    this.skills.push(this.createSkill());

    this.projects.clear();

    this.professionalInformation.patchValue({
      experienceType: 'Fresher'
    });

    this.submitted = false;
    this.successMessage = '';

  }

  submitApplication(): void {

    this.applicationForm.markAllAsTouched();

    if (this.applicationForm.invalid) {
      this.successMessage = '';
      return;
    }

    const applicationData = this.applicationForm.getRawValue() as Application;

    this.applicationService.addApplication(applicationData);

    this.successMessage = 'Your job application has been submitted successfully!';

    this.submitted = true;

  }

  getFieldError(groupName: string, fieldName: string): boolean {

    const control = this.applicationForm.get(
      groupName + '.' + fieldName
    );

    return !!(
      control &&
      control.invalid &&
      (control.touched || control.dirty)
    );

  }

}
