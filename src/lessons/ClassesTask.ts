type CommonOptions = { prefix: string } | { extension: string }

abstract class FileProcessor<T extends Record<string, unknown>> {
  protected files: string[] = []
  constructor(files: string[])
  constructor(directory: string)
  constructor(data: string | string[]) {
    if (Array.isArray(data)) {
      this.files = data
    } else {
      this.files = this.getFilesFromDirectory(data)
    }
  }

  private getFilesFromDirectory = (directory: string): string[] => {
    //
    return ['file1.txt', 'file2.txt']
  }

  abstract transformer: (file: string, settings: T) => string

  processFiles = (
    transformer: (file: string, settings: T) => string,
    settings: T
  ) => {
    // if not exist file catch error
    this.files.forEach((file) => {
      console.log(transformer(file, settings))
    })
  }
}

class addPrefixTransformer extends FileProcessor<{ prefix: string }> {
  transformer = (file: string, settings: { prefix: string }) => {
    return `${settings.prefix}${file}`
  }
}

class ChangeExtensionTransformer extends FileProcessor<{ extension: string }> {
  transformer = (file: string, settings: { extension: string }) => {
    return `${file}.${settings.extension}`
  }
}

class RenameTransformer extends FileProcessor<{ newName: string }> {
  transformer = (file: string, settings: { newName: string }) => {
    const extension = file.split('.').pop()
    return `${settings.newName}.${extension}`
  }
}

const prefixTransformer = new addPrefixTransformer('/some/directory')

const extensionTransformer = new ChangeExtensionTransformer([
  'file1.txt',
  'file2.txt',
])
