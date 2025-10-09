import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { JobProfileForm } from 'src/app/components/models/form/job-profile-form';
import { IJobProfile } from 'src/app/components/models/job-profile';
import { HwButtonLinearComponent } from "src/app/components/buttons/hw-button-linear/hw-button-linear.component";
import { Subject, takeUntil } from 'rxjs';
import { UsersService } from 'src/app/services/users/app/users-app.service';
import { IUser } from 'src/app/components/models/user';
import { PersonPictureComponent } from "src/app/components/person-picture/person-picture.component";
import { OpportunitiesAppService } from 'src/app/services/opportunities/app/opportunities-app.service';
import { HttpErrorResponse } from '@angular/common/http';
import { HwLoadingComponent } from "src/app/components/hw-loading/hw-loading.component";
import { JobProfilePlaceholderComponent } from "src/app/components/layout/placeholder/job-profile-placeholder/job-profile-placeholder.component";

@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule, CommonModule, HwButtonLinearComponent, HwLoadingComponent, JobProfilePlaceholderComponent],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home implements OnInit {
  public onDestroy$: Subject<void> = new Subject<void>();
  private readonly usersService = inject(UsersService);
  private readonly jobsService = inject(OpportunitiesAppService);
  private readonly INVTMessagesService = inject(INVTMessagesService);
  private readonly INVTErrorsService = inject(INVTErrorsService);
  public userProfile?: IUser;
  public isButtonLoading = false;
  public isLoadingJobProfile = false;
  public jobProfile?: IJobProfile;

  public currencies = [
    { value: 'BRL', label: 'Real (BRL)' },
    { value: 'USD', label: 'Dólar (USD)' },
    { value: 'EUR', label: 'Euro (EUR)' }
  ];

  public contractTypes = [
    { value: 1, label: 'CLT' },
    { value: 2, label: 'PJ' },
    { value: 3, label: 'Freelancer' }
  ];

  public employmentTypes = [
    { value: 1, label: 'Presencial' },
    { value: 2, label: 'Remoto' },
    { value: 3, label: 'Híbrido' }
  ];

  mainFormGroup: FormGroup = this.formBuilder.group({
    id: [''],
    desiredJobTitle: ['', Validators.required],
    expectedSalary: ['', Validators.required],
    currency: ['', Validators.required],
    contractTypeId: ['', Validators.required],
    employmentTypeId: ['', Validators.required],
    linkedInUrl: [''],
    gitHubUrl: ['']
  });

  constructor(private formBuilder: FormBuilder) {}

  ngOnInit() {
    this.isLoadingJobProfile = true;
    this.jobsService.getJobsProfile().pipe(takeUntil(this.onDestroy$)).subscribe({
      next: (profile: IJobProfile) => {
        this.jobProfile = profile;
        this.fillFormJobProfileInformation(this.jobProfile);
        this.isLoadingJobProfile = false;
      },
      error: (err: HttpErrorResponse) => {
        this.isLoadingJobProfile = false;
        this.INVTMessagesService.showError(
          this.INVTErrorsService.buildMessageError(err)
        );
      },
    });


    this.usersService.getUserProfile();
    this.usersService.userProfile$
      .pipe(takeUntil(this.onDestroy$))
      .subscribe({
        next: (profile) => {
          if (!profile) {
            return;
          }
          this.userProfile = profile;
        },
      });
  }

  ngOnDestroy() {
    this.onDestroy$.next();
    this.onDestroy$.complete();
  }

  fillFormJobProfileInformation(jobProfile: IJobProfile) {
    this.mainFormGroup.patchValue({
      id: jobProfile.id,
      desiredJobTitle: jobProfile.desiredJobTitle,
      expectedSalary: jobProfile.expectedSalary,
      currency: jobProfile.currency,
      contractTypeId: jobProfile.contractTypeId,
      employmentTypeId: jobProfile.employmentTypeId,
      linkedInUrl: jobProfile.linkedInUrl,
      gitHubUrl: jobProfile.gitHubUrl
    });
  }

  onSubmit(): void {
    if (!this.mainFormGroup.valid) {
      INVTUtilities.validateAllFormFields(this.mainFormGroup);
      return;
    }
    this.isButtonLoading = true;
    this.jobsService.updateJobProfile(
      this.mainFormGroup.value
    ).subscribe({
      next: () => {
        this.isButtonLoading = false;
        this.INVTMessagesService.showSuccess(
          "Dados do usuário atualizados"
        );
        this.jobsService.setJobProfile(
          this.mainFormGroup.value
        );
      },
      error: (err: HttpErrorResponse) => {
        this.isButtonLoading = false;
        this.INVTMessagesService.showError(
          this.INVTErrorsService.buildMessageError(err)
        );
      },
    });
  }
}
