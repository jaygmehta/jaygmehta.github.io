# Hide routine build chatter, and keep warnings, errors, and the local
# server address visible.
module QuietRoutineBuildInfo
  HIDDEN_INFO_TOPICS = [
    "AutoPages:",
    "Pagination:",
    "Imagemagick:",
    "Jekyll Feed:",
    "AlImgTools:",
  ].freeze

  def info(topic, message = nil, &block)
    return if HIDDEN_INFO_TOPICS.include?(topic.to_s)

    super
  end
end

Jekyll.logger.singleton_class.prepend(QuietRoutineBuildInfo)

# jekyll-terser and al_folio_core print "Terser: Minifying" with puts,
# which Jekyll's logger cannot hide. Silence those lines after the theme
# generator is installed.
module QuietTerserMessages
  def generate(site)
    original_stdout = $stdout
    $stdout = File.open(File::NULL, "w")
    super
  ensure
    $stdout.close if $stdout && $stdout != original_stdout
    $stdout = original_stdout
  end
end

Jekyll::Hooks.register :site, :after_init, priority: :low do |_site|
  next unless defined?(Jekyll::Terser::TerserGenerator)

  generator = Jekyll::Terser::TerserGenerator
  generator.prepend(QuietTerserMessages) unless generator.ancestors.include?(QuietTerserMessages)
end
