import { createBdd } from 'playwright-bdd';
import { test } from '../../../../src/fixtures/bdd-fixtures';

const { Given, When, Then } = createBdd(test);

Given('the user opens the Document Library File Repository', async ({ fileRepositoryPage }) => {
  await fileRepositoryPage.openDocumentLibrary();
});

Given('the user expands the File Repository panel', async ({ fileRepositoryPage }) => {
  await fileRepositoryPage.expandPanel();
});

Then('the user deletes an existing file in the File Repository', async ({ fileRepositoryPage }) => {
  await fileRepositoryPage.ensureFile();
  await fileRepositoryPage.deleteFile();
});

When('the user uploads a file to the File Repository', async ({ fileRepositoryPage }) => {
  await fileRepositoryPage.upload();
});

Then(
  'the user cancels the delete action in the File Repository',
  async ({ fileRepositoryPage }) => {
    await fileRepositoryPage.cancelDelete();
  },
);

Then(
  'the user confirms the delete action in the File Repository',
  async ({ fileRepositoryPage }) => {
    await fileRepositoryPage.confirmDelete();
  },
);

Then('the user uploads a second file to the File Repository', async ({ fileRepositoryPage }) => {
  await fileRepositoryPage.uploadSecond();
});

Then(
  'the user uploads a file to Schematic from the File Repository',
  async ({ fileRepositoryPage }) => {
    await fileRepositoryPage.uploadToSchematic();
  },
);

Then('the user downloads the file from the File Repository', async ({ fileRepositoryPage }) => {
  await fileRepositoryPage.downloadFile();
});

When(
  'the user attempts to overwrite the file in the File Repository',
  async ({ fileRepositoryPage }) => {
    await fileRepositoryPage.beginOverwrite();
  },
);

Then(
  'the user cancels the overwrite action in the File Repository',
  async ({ fileRepositoryPage }) => {
    await fileRepositoryPage.cancelOverwrite();
  },
);

Then('the user overwrites the file in the File Repository', async ({ fileRepositoryPage }) => {
  await fileRepositoryPage.overwrite();
});

When(
  'the user clicks Edit for the second file in the File Repository to rename it to {string}',
  async ({ fileRepositoryPage }, newName: string) => {
    await fileRepositoryPage.beginRename(newName);
  },
);

When(
  'the user changes the file name to {string} in the File Repository row',
  async ({ fileRepositoryPage }, name: string) => {
    await fileRepositoryPage.enterNewName(name);
  },
);

When('the user saves the new file name in the File Repository', async ({ fileRepositoryPage }) => {
  await fileRepositoryPage.saveNewName();
});

Then(
  'the File Repository shows the file renamed to {string}',
  async ({ fileRepositoryPage }, name: string) => {
    await fileRepositoryPage.verifyRenamed(name);
  },
);

When(
  'the user clicks the Select dropdown and chooses Reject for the file in the File Repository',
  async ({ fileRepositoryPage }) => {
    await fileRepositoryPage.rejectFile();
  },
);

Then('the File Repository shows the file as Rejected', async ({ fileRepositoryPage }) => {
  await fileRepositoryPage.verifyRejected();
});

When(
  'the user clicks the Select dropdown and chooses Mark Verified for the untagged file in the File Repository',
  async ({ fileRepositoryPage }) => {
    await fileRepositoryPage.markVerifiedWithoutTag();
  },
);

Then('the File Repository shows the tag required error', async ({ fileRepositoryPage }) => {
  await fileRepositoryPage.verifyTagRequiredError();
});

When(
  'the user selects the {string} tag in the File Repository tag dropdown',
  async ({ fileRepositoryPage }, tag: string) => {
    await fileRepositoryPage.selectTag(tag);
  },
);

When(
  'the user clicks the Select dropdown and chooses Mark Verified for the tagged file in the File Repository',
  async ({ fileRepositoryPage }) => {
    await fileRepositoryPage.markVerified();
  },
);

Then('the File Repository shows the file as Verified', async ({ fileRepositoryPage }) => {
  await fileRepositoryPage.verifyVerified();
});
