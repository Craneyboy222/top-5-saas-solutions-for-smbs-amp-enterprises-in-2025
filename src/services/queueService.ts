import Queue from 'bull';

const jobQueue = new Queue('jobQueue');

// Queue service with job processing
export const queueService = {
  addJob: async (jobData: any) => {
    try {
      await jobQueue.add(jobData);
      console.log('Job added to queue');
    } catch (error) {
      console.error('Error adding job to queue:', error);
    }
  },
  processJobs: () => {
    jobQueue.process(async (job) => {
      console.log('Processing job:', job.id);
      // Logic for processing job
      // ...
    });
  }
};

queueService.processJobs();