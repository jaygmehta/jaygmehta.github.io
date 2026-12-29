# Opt in to the timezone behavior ActiveSupport will use by default in Rails 8.
# Without this, Jekyll prints a deprecation warning on every build.
require "active_support"

ActiveSupport.to_time_preserves_timezone = true
